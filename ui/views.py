"""Dashboard pages for SmartShelf AI."""

import base64
import hashlib
from html import escape
import json
import sqlite3
from datetime import datetime, timezone

import streamlit as st

from src import api_client as api
from src.analytics import display_time, scans_frame
from src.config import ROOT
from src.api_client import clear_scans, delete_scan
from src.recommendations import fruit_storage_tip, get_confidence_level, get_storage_recommendation
from src.uploads import preview_image, validate_image_file
from src.utils import display_label
from ui.light_rays import light_rays_hero
from ui.visuals import confidence_chart, freshness_chart, fruit_chart, prediction_chart, trend_chart

PAGES = ("Dashboard", "Freshness Detection", "Scan History", "Analytics", "Food Waste Insights",
         "AI Model Information", "About Project", "Settings", "Food & Drink Lab", "Shelf Assistant", "Dataset Hub",
         "Smart Inventory", "Notifications")
ICONS = {
    "Dashboard": "dashboard",
    "Freshness Detection": "center_focus_strong",
    "Scan History": "history",
    "Analytics": "analytics",
    "Food Waste Insights": "eco",
    "AI Model Information": "model_training",
    "About Project": "info",
    "Settings": "settings",
    "Food & Drink Lab": "category",
    "Shelf Assistant": "auto_awesome",
    "Dataset Hub": "database",
    "Smart Inventory": "inventory_2",
    "Notifications": "notifications",
}
NAV_GROUPS = (
    ("WORKSPACE", ("Dashboard", "Freshness Detection", "Food & Drink Lab")),
    ("YOUR DATA", ("Smart Inventory", "Scan History", "Analytics", "Food Waste Insights", "Notifications")),
    ("INTELLIGENCE", ("AI Model Information", "Shelf Assistant", "Dataset Hub")),
    ("PROJECT", ("About Project", "Settings")),
)
BADGES = {"fresh": ("#d5f5e4", "#12613e"), "slightly_spoiled": ("#fff0cd", "#88520c"),
          "spoiled": ("#ffe1dc", "#9c3029"), "unassessed": ("#e1eaf5", "#315279")}


def navigate(page):
    """Change the selected page from a button callback."""
    st.session_state.active_page = page


def sidebar(unread=0):
    """Render grouped workspace navigation and appearance controls."""
    if "active_page" not in st.session_state:
        previous_page = st.session_state.get("navigation", "Dashboard")
        st.session_state.active_page = previous_page if previous_page in PAGES else "Dashboard"
    page = st.session_state.active_page

    with st.sidebar:
        st.html('<div class="shelf-brand"><div class="shelf-mark"><svg width="27" height="27" viewBox="0 0 28 28" fill="none"><path d="M5 20h18M7 16h14M10 12h8" stroke="white" stroke-width="2.5" stroke-linecap="round"/><path d="M14 11c0-5 3-8 9-8-1 5-4 8-9 8Z" fill="#a5efc4"/></svg></div><div><strong>SmartShelf AI</strong><small>Intelligence workspace</small></div></div>')
        st.html('<div class="shelf-nav-intro"><span>YOUR WORKSPACE</span><small>Navigate your produce intelligence tools</small></div>')
        for group, pages in NAV_GROUPS:
            st.html(f'<div class="shelf-nav-group">{escape(group)}</div>')
            for destination in pages:
                label = f"Notifications ({unread})" if destination == "Notifications" and unread else destination
                st.button(label, key=f"sidebar_nav_{PAGES.index(destination)}",
                          icon=f":material/{ICONS[destination]}:",
                          type="primary" if page == destination else "secondary",
                          width="stretch", on_click=navigate, args=(destination,))
        st.html('<div class="shelf-sidebar-footer"><span class="sidebar-footer-dot"></span><div><strong>Local workspace</strong><small>SE-314L · AI project</small></div></div>')
        st.toggle("Dark appearance", key="dark_mode")
        st.toggle("Interface motion", value=True, key="interface_motion")
    return page, st.session_state.get("dark_mode", False)


def page_header(title, subtitle, section="WORKSPACE"):
    """Display a consistent heading for a workspace page."""
    st.html(f'<div class="shelf-kicker">{escape(section)} / {escape(title)}</div>')
    st.title(title)
    st.caption(subtitle)


def hero(stats):
    """Render the WebGL hero using actual saved-scan statistics."""
    svg = (ROOT / "assets/shelf-illustration.svg").read_bytes()
    image = base64.b64encode(svg).decode("ascii")
    average = f'{stats["average"]:.0%}' if stats["average"] is not None else "—"
    if not st.session_state.get("interface_motion", True):
        st.html(f'<section class="shelf-hero"><div><span class="hero-tag">SMARTSHELF WORKSPACE</span>'
                f'<h2>See what’s fresh.<br>Know what to do next.</h2>'
                f'<p>{stats["total"]} saved scans · {escape(average)} average freshness confidence</p>'
                f'</div><img alt="" src="data:image/svg+xml;base64,{image}"></section>')
        return
    light_rays_hero(
        total_scans=stats["total"],
        average_confidence=average,
        illustration_url=f"data:image/svg+xml;base64,{image}",
        key="dashboard-light-rays",
    )


def kpis(stats):
    """Render summary cards using only stored scan data."""
    values = (("Images analyzed", str(stats["total"]), "#438dce"),
              ("Fresh detected", str(stats["fresh"]), "#20a577"),
              ("Spoiled detected", str(stats["spoiled"]), "#df6058"),
              ("Avg. confidence", f'{stats["average"]:.1%}' if stats["average"] is not None else "—", "#e4a43b"))
    for column, (label, value, color) in zip(st.columns(4), values):
        with column:
            number = (f'<span class="shelf-sr-only">{value}</span><span class="shelf-count" '
                      f'aria-hidden="true" style="--target:{value}"></span>') if value.isdigit() else value
            st.html(f'<div class="shelf-kpi"><div class="kpi-label"><i class="shelf-dot" style="--dot:{color}"></i>{label}</div><div class="kpi-value">{number}</div></div>')


def empty_state(message):
    """Show a consistent empty state."""
    st.html(f'<div class="shelf-empty">{escape(message)}</div>')


def badge(label):
    """Render a freshness label using the matching status color."""
    bg, fg = BADGES[label]
    st.html(f'<span class="shelf-badge" style="--badge-bg:{bg};--badge-fg:{fg}">{escape(display_label(label))}</span>')


def scan_row(scan):
    """Show a stored thumbnail and the corresponding prediction."""
    with st.container(border=True):
        image, details, result, score = st.columns([1, 3, 2, 1.5], vertical_alignment="center")
        with image:
            st.image(scan["thumbnail"], width=70)
        with details:
            st.markdown(f'**{display_label(scan["fruit"])}**')
            st.caption(display_time(scan["created_at"]))
        with result:
            badge(scan["freshness"])
        with score:
            score_value = scan["fruit_confidence"] if scan["freshness"] == "unassessed" else scan["confidence"]
            st.markdown(f'**{score_value:.1%}**')
            st.caption("Item confidence" if scan["freshness"] == "unassessed" else "Confidence")


def dashboard(scans, dark, stats, notifications=()):
    """Show a command-center layout from real workspace records."""
    page_header("Dashboard", "A live view of freshness checks and shelf activity.")
    name = st.session_state.get("workspace_name", "").strip()
    st.caption(f"{'Welcome, ' + name + ' · ' if name else 'Welcome · '}{datetime.now().strftime('%A, %B %d, %Y')}")
    hero(stats)

    st.html('<div class="shelf-section-heading"><div><span>QUICK ACTIONS</span>'
            '<h2>Choose where to start</h2></div><small>Your tools, one click away</small></div>')
    action_columns = st.columns([1.15, 1, 1], gap="medium")
    actions = (
        ("action-scan", "01 · FRESHNESS", "Check fruit freshness",
         "Assess an apple, banana, or orange with the trained models.",
         "Start a scan", "center_focus_strong", "Freshness Detection"),
        ("action-catalog", "02 · CATALOG", "Identify a food or drink",
         "Explore supported fruit, food, and drink categories.",
         "Open the catalog", "category", "Food & Drink Lab"),
        ("action-assistant", "03 · ASSISTANT", "Ask about your scans",
         "Find saved results and project guidance in your workspace.",
         "Open assistant", "auto_awesome", "Shelf Assistant"),
    )
    for column, (key, tag, title, description, button, icon, destination) in zip(action_columns, actions):
        with column, st.container(border=True, key=key):
            st.html(f'<div class="shelf-action-copy"><span>{escape(tag)}</span>'
                    f'<h3>{escape(title)}</h3><p>{escape(description)}</p></div>')
            st.button(button, key=f"dashboard_{key}", icon=f":material/{icon}:",
                      type="primary" if destination == "Freshness Detection" else "secondary",
                      width="stretch", on_click=navigate, args=(destination,))

    frame = scans_frame(scans)
    st.html('<div class="shelf-section-heading shelf-data-heading"><div><span>WORKSPACE OVERVIEW</span>'
            '<h2>What your scans show</h2></div><small>Counts and confidence from saved predictions</small></div>')
    kpis(stats)
    assessed = sum(s["freshness"] != "unassessed" for s in scans)
    slightly = sum(s["freshness"] == "slightly_spoiled" for s in scans)
    a, b = st.columns(2)
    a.metric("Slightly spoiled", slightly)
    b.metric("Freshness rate", f'{stats["fresh"] / assessed:.1%}' if assessed else "—",
             help="Fresh classifications divided by scans with a freshness assessment.")

    overview, recent = st.columns([1.2, 0.8], gap="large")
    with overview:
        if frame.empty:
            with st.container(border=True):
                empty_state("No scans yet. Run a freshness scan to populate your dashboard and charts.")
        else:
            with st.container(border=True):
                st.markdown("#### Freshness distribution")
                st.altair_chart(freshness_chart(frame, dark), use_container_width=True)
            with st.container(border=True):
                st.markdown("#### Fruit categories")
                st.altair_chart(fruit_chart(frame, dark), use_container_width=True)

    with recent:
        with st.container(border=True):
            st.markdown("#### Recent detections")
            if scans:
                for scan in scans[:4]:
                    scan_row(scan)
                st.button("View all scans", icon=":material/arrow_forward:",
                          on_click=navigate, args=("Scan History",))
            else:
                st.caption("Your most recent scans will appear here.")
        with st.container(border=True):
            st.markdown("#### Food waste insights")
            st.write("Review spoiled detections and handling guidance to identify where earlier inspection may help.")
            st.button("Explore insights", icon=":material/arrow_forward:",
                      on_click=navigate, args=("Food Waste Insights",))
        with st.container(border=True):
            st.markdown("#### Recent notifications")
            if notifications:
                for note in notifications[:3]:
                    st.caption(display_time(note["created_at"]))
                    st.write(note["message"])
                st.button("Open notifications", on_click=navigate, args=("Notifications",))
            else:
                st.caption("No notifications yet.")


def prediction_explanation(freshness, fruit):
    """Explain the meaning of the two model scores without claiming safety."""
    return (f'The fruit model gave {display_label(fruit["label"])} the highest score '
            f'({fruit["confidence"]:.1%}). The freshness model ranked '
            f'{display_label(freshness["label"])} highest ({freshness["confidence"]:.1%}). '
            'These scores describe model confidence, not a food safety assessment.')


def result_panel(freshness, fruit, dark, preview=None):
    """Render the current scan result, explanation and downloadable report."""
    with st.container(border=True):
        st.caption("MODEL RESULT")
        image_col, result_col = st.columns([1, 2], vertical_alignment="center")
        if preview is not None:
            image_col.image(preview, caption="Scanned image", width="stretch")
        confidence = max(0.0, min(1.0, float(freshness["confidence"])))
        with result_col:
            st.subheader(display_label(fruit["label"]))
            st.caption(f'Fruit confidence · {fruit["confidence"]:.1%}')
            st.html(f'<div class="shelf-confidence-ring" style="--score:{confidence * 100:.3f}%" '
                    f'role="img" aria-label="Freshness confidence {confidence:.1%}">'
                    f'<span>{confidence:.0%}</span></div>')
        badge(freshness["label"])
        st.markdown(f'**Freshness confidence · {freshness["confidence"]:.1%}**')
        st.progress(freshness["confidence"])
        if get_confidence_level(freshness["confidence"]) == "Low" or fruit["confidence"] < .6:
            st.warning("Low confidence. Retake one fruit in natural light with a clear background.")
        st.markdown("#### Prediction explanation")
        st.write(prediction_explanation(freshness, fruit))
        st.altair_chart(prediction_chart(freshness["top_predictions"], dark), use_container_width=True)
        st.markdown("#### Recommended action")
        st.info(get_storage_recommendation(freshness["label"]))
        st.write(fruit_storage_tip(fruit["label"]))
        from ui.reference_gallery import reference_image
        with st.expander("Reference picture for the predicted fruit", expanded=True):
            reference_image(fruit["label"])
        st.caption("Image based predictions are estimates, not food-safety certification. Inspect the fruit before use.")
        report = {"generated_at": datetime.now(timezone.utc).isoformat(), "fruit": fruit,
                  "freshness": freshness, "recommendation": get_storage_recommendation(freshness["label"]),
                  "disclaimer": "This system provides an AI estimate, not a food-safety guarantee."}
        st.download_button("Download prediction report", json.dumps(report, indent=2),
                           file_name="smartshelf-prediction.json", mime="application/json")


def detection(dark):
    """Validate an upload, run both models and persist an explicitly requested scan."""
    from ui.reference_gallery import category_picker, reference_image

    page_header("Freshness Detection", "Upload your desired fruit's picture.", "AI SCANNER")
    names = api.get_json("/v1/catalog")["items"]
    fruits = [name for name in names if name in
              ("apple", "banana", "orange", "grape", "pineapple", "strawberry",
               "watermelon", "kiwi", "mango", "pear")]
    mode = st.radio("Scan mode", ["Fruit identification", "Freshness assessment"], horizontal=True)
    choices = fruits if mode == "Fruit identification" else ["apple", "banana", "orange"]
    with st.expander("Fruit reference pictures", expanded=True):
        category_picker(choices, "scanner_reference_" + mode)
    if mode == "Freshness assessment":
        st.caption("Freshness models currently support apple, banana and orange.")
    with st.container(border=True):
        st.markdown("#### Image input")
        st.caption("Drag and drop a JPG, JPEG or PNG · maximum 10 MB")
        upload = st.file_uploader("Choose a fruit image", type=["jpg", "jpeg", "png"], key="scanner_upload")
        if upload is None:
            empty_state("Choose an image to preview it before analysis.")
            return
        content = upload.getvalue()
        try:
            validate_image_file(upload.name, content)
            preview = preview_image(content)
        except ValueError as exc:
            st.error(str(exc))
            return
        digest = hashlib.sha256(content).hexdigest()
        left, right = st.columns([1, 1], gap="large")
        with left, st.container(key="scanner_preview"):
            st.image(preview, caption="Image preview", width="stretch")
        with right:
            if st.button("Identify fruit" if mode == "Fruit identification" else "Analyze Freshness", type="primary"):
                with st.spinner("Analyzing fruit and freshness…"):
                    try:
                        if mode == "Fruit identification":
                            item = api.predict("catalog", upload.name, content)["item"]
                            st.session_state.last_identity = (digest, item)
                        else:
                            response = api.predict("freshness", upload.name, content, save=True)
                            freshness, fruit = response["freshness"], response["fruit"]
                            st.session_state.last_scan = (digest, freshness, fruit)
                            st.toast("Scan saved to history")
                    except (ValueError, RuntimeError) as exc:
                        st.error(f"Analysis could not complete: {exc}")
    identity = st.session_state.get("last_identity")
    if mode == "Fruit identification" and identity and identity[0] == digest:
        item = identity[1]
        picture, details = st.columns(2)
        reference_image(item["label"], picture)
        details.subheader(display_label(item["label"]))
        details.write(f'Model score: {item["confidence"]:.1%}')
        details.caption("Identification only. A reference picture is shown for the predicted category.")
        if item["label"] not in fruits:
            details.warning("The catalog ranked a non-fruit item highest. Try a clearer photo of one fruit.")
        if st.button("Save identification"):
            api.predict("catalog", upload.name, content, save=True)
            st.toast("Identification saved")
    last = st.session_state.get("last_scan")
    if mode == "Freshness assessment" and last and last[0] == digest:
        result_panel(last[1], last[2], dark, preview)


def history_page(scans):
    """Search, filter, export and delete persistent scan records."""
    page_header("Scan History", "Review saved predictions and their image thumbnails.")
    if not scans:
        empty_state("No saved scans yet.")
        st.button("Start a scan", type="primary", on_click=navigate, args=("Freshness Detection",))
        return
    a, b, c = st.columns([2, 1, 1])
    query = a.text_input("Search", placeholder="Fruit, label or date").strip().lower()
    fruit = b.selectbox("Item", ["All"] + sorted({s["fruit"] for s in scans}), format_func=display_label)
    freshness = c.selectbox("Freshness", ["All", "fresh", "slightly_spoiled", "spoiled", "unassessed"], format_func=display_label)
    filtered = [s for s in scans if (fruit == "All" or s["fruit"] == fruit)
                and (freshness == "All" or s["freshness"] == freshness)
                and (not query or query in f'{s["fruit"]} {display_label(s["freshness"])} {s["created_at"]}'.lower())]
    st.caption(f"{len(filtered)} matching scans")
    if not filtered:
        empty_state("No scans match these filters.")
        return
    frame = scans_frame(filtered)
    st.download_button("Export filtered history", frame.to_csv(index=False), "smartshelf-history.csv", "text/csv")
    ids = [s["id"] for s in filtered]
    selected = st.selectbox("Select scan to delete", ids, format_func=scan_id_label)
    if st.button("Delete selected scan"):
        delete_scan(selected)
        st.toast("Scan deleted")
        st.rerun()
    for scan in filtered[:50]:
        scan_row(scan)
    if len(filtered) > 50:
        st.caption("Showing the latest 50 matching scans. Export includes all matches.")


def scan_id_label(scan_id):
    """Format a scan ID in the deletion selector."""
    return f"Scan #{scan_id}"


def analytics_page(scans, dark, stats):
    """Display interactive analytics computed from the scan database."""
    page_header("Analytics", "Explore patterns in your saved model predictions.")
    frame = scans_frame(scans)
    kpis(stats)
    if frame.empty:
        empty_state("Run a scan to generate analytics.")
        return
    assessed = frame[frame["freshness"] != "unassessed"]
    spoiled = int((assessed["freshness"] == "spoiled").sum())
    st.metric("Spoilage classification rate", f"{spoiled / len(assessed):.1%}" if len(assessed) else "—",
              help="Spoiled predictions divided by freshness assessments.")
    daily = frame.assign(day=frame["created_at"].dt.floor("D")).groupby("day").size().rename("Scans")
    st.markdown("#### Daily scan activity")
    st.line_chart(daily)
    st.download_button("Export analytics records", frame.to_csv(index=False),
                       "smartshelf-analytics.csv", "text/csv")
    left, right = st.columns(2)
    with left, st.container(border=True):
        st.markdown("#### Freshness classification")
        st.altair_chart(freshness_chart(frame, dark), use_container_width=True)
    with right, st.container(border=True):
        st.markdown("#### Fruit type analysis")
        st.altair_chart(fruit_chart(frame, dark), use_container_width=True)
    with st.container(border=True):
        st.markdown("#### Weekly detection trends")
        st.altair_chart(trend_chart(frame, dark), use_container_width=True)
    with st.container(border=True):
        st.markdown("#### Confidence distribution")
        st.altair_chart(confidence_chart(frame, dark), use_container_width=True)


def insights_page(scans, stats):
    """Explain measured detections and practical handling actions."""
    page_header("Food Waste Insights", "Use inspection results to prioritize human review and handling.")
    frame = scans_frame(scans)
    flagged = stats["spoiled"] + int((frame["freshness"] == "slightly_spoiled").sum())
    a, b, c = st.columns(3)
    a.metric("Scans reviewed", stats["total"])
    b.metric("Spoiled detections", stats["spoiled"])
    c.metric("Needs inspection", flagged)
    with st.container(border=True):
        st.markdown("#### Monitoring insight")
        if stats["total"]:
            st.write(f'{flagged / stats["total"]:.1%} of saved scans were classified as slightly spoiled or spoiled.')
        else:
            st.write("No measured detections are available yet.")
        st.caption("This is a count of model classifications, not a measurement of food saved or emissions avoided.")
    for label in ("fresh", "slightly_spoiled", "spoiled"):
        with st.expander(display_label(label), expanded=True):
            st.write(get_storage_recommendation(label))
    st.info("Earlier inspection and appropriate storage can help reduce avoidable waste. Discard fruit with visible mold or signs of unsafe spoilage. A photograph cannot establish food safety.")
    from ui.workspace_view import waste_log
    waste_log()


def model_page(reports, matrix):
    """Describe the actual models, preprocessing and saved evaluation metrics."""
    page_header("AI Model Information", "Technical details of the trained SmartShelf classifiers.", "MODEL LAB")
    st.markdown("#### Architecture pipeline")
    st.html('<div class="shelf-flow"><span>Input image</span> → <span>RGB · 224 × 224</span> → <span>MobileNetV2</span> → <span>Pooling + Dense</span> → <span>Softmax</span></div>')
    st.write("Computer vision converts images into numerical features. A convolutional neural network learns visual patterns; MobileNetV2 provides a compact feature extractor. Transfer learning adapts ImageNet features to this fruit dataset.")
    st.write("TensorFlow/Keras resizes RGB images to 224 × 224 and scales pixels to −1 to 1. Global average pooling and dropout feed a three-unit softmax layer. Two models independently predict fruit type and freshness.")
    report = reports["freshness"]
    fruit_report = reports["fruit"]
    st.markdown("#### Held-out evaluation")
    if report:
        st.metric("Freshness test accuracy", f'{report["accuracy"]:.2%}')
        rows = [{"Class": display_label(k), "Precision": report[k]["precision"],
                 "Recall": report[k]["recall"], "F1": report[k]["f1-score"], "Images": report[k]["support"]}
                for k in ("fresh", "slightly_spoiled", "spoiled")]
        st.dataframe(rows, hide_index=True, use_container_width=True)
        st.image(matrix, caption="Freshness confusion matrix", width=420)
    else:
        st.caption("Freshness evaluation report not found.")
    if fruit_report:
        metrics = fruit_report["test"]
        st.metric("Fruit type test accuracy", f'{metrics["accuracy"]:.2%}')
    if reports["catalog"]:
        catalog = reports["catalog"]["test"]
        st.metric("Food catalog test accuracy", f'{catalog["accuracy"]:.2%}')
        st.caption(f'Catalog evaluation uses {catalog["count"]} images. The small sample limits reliability.')
    st.caption("The original freshness and fruit models used 377 training, 80 validation and 80 test images. The current compact collection has 15 images per item. Related photos may occur across splits. Confidence is not calibrated for food safety.")
    st.write("Freshness training used a frozen backbone followed by fine tuning. The fruit classifier trained a separate head on the saved backbone.")


def about_page():
    """Present the project scope and academic context."""
    page_header("About Project", "SmartShelf AI · SE-314L Artificial Intelligence")
    with st.container(border=True):
        st.markdown("#### Project overview")
        st.write("SmartShelf AI is an academic computer vision system for classifying fruit freshness and supporting earlier inspection of produce.")
        st.markdown("**Project type:** AI-Based Classification System  \n**Domain:** Computer Vision  \n**Technique:** Deep Learning, CNN and Transfer Learning  \n**Language:** Python  \n**Framework:** TensorFlow / Keras  \n**Development:** VS Code and Python workspace  \n**Developers:** Nasir and Ahmed")
    st.markdown("#### Objectives and scope")
    st.write("Classify apple, banana and orange freshness; identify supported foods and juice in the Food & Drink Lab; record predictions and summarize trends. Images outside these categories may still receive a prediction.")
    st.info("This system provides an AI estimate, not a food-safety guarantee.")


def settings_page(scans):
    """Explain local storage and offer explicit history management."""
    page_header("Settings", "Manage your workspace appearance and saved scans.")
    st.write("Use the sidebar switches to change appearance and interface motion for this session. System reduced motion preferences are also respected.")
    def save_name():
        st.session_state.workspace_name = st.session_state.workspace_name_input

    st.text_input("Workspace display name", value=st.session_state.get("workspace_name", ""),
                  key="workspace_name_input", max_chars=60, on_change=save_name,
                  help="Shown on the dashboard for this browser session.")
    with st.container(border=True):
        st.markdown("#### Local scan storage")
        st.write(f"{len(scans)} scans are stored in the project’s SQLite database. Each record includes a small thumbnail, timestamp and model scores.")
        confirmed = st.checkbox("I want to permanently delete all saved scans")
        if st.button("Delete all scan history", disabled=not confirmed, type="secondary"):
            clear_scans()
            st.session_state.pop("last_scan", None)
            st.toast("Scan history cleared")
            st.rerun()
