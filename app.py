"""SmartShelf Streamlit dashboard. Data and inference are served by FastAPI."""

import streamlit as st

st.set_page_config(page_title="SmartShelf AI | Freshness Intelligence", page_icon="🍎", layout="wide", initial_sidebar_state="expanded")

from src import api_client as api
from ui import views
from ui.styles import apply_styles


def main():
    apply_styles(st.session_state.get("dark_mode", False),
                 st.session_state.get("interface_motion", True))
    try:
        api.get_json("/health")
        scans = api.list_scans()
        stats = api.get_json("/v1/analytics")
        notifications = api.get_json("/v1/workspace/notifications")
        page, dark = views.sidebar(sum(not n["is_read"] for n in notifications))
        if page == "Dashboard":
            views.dashboard(scans, dark, stats, notifications)
        elif page == "Freshness Detection":
            views.detection(dark)
        elif page == "Scan History":
            views.history_page(scans)
        elif page == "Smart Inventory":
            from ui.workspace_view import inventory_page
            inventory_page()
        elif page == "Notifications":
            from ui.workspace_view import notifications_page
            notifications_page(notifications)
        elif page == "Analytics":
            views.analytics_page(scans, dark, stats)
        elif page == "Food Waste Insights":
            views.insights_page(scans, stats)
        elif page == "AI Model Information":
            matrix = api.request("GET", "/v1/models/freshness/confusion-matrix").content
            views.model_page(api.get_json("/v1/models"), matrix)
        elif page == "About Project":
            views.about_page()
        elif page == "Settings":
            views.settings_page(scans)
        elif page == "Food & Drink Lab":
            from ui.catalog_view import catalog_page
            catalog_page(api.get_json("/v1/catalog")["items"])
        elif page == "Shelf Assistant":
            from ui.assistant_view import assistant_page
            assistant_page()
        elif page == "Dataset Hub":
            if api.embedded():
                st.info("Kaggle downloads and dataset preparation are available in the local SmartShelf installation.")
            else:
                from ui.dataset_view import dataset_page
                dataset_page()
    except api.ApiError as exc:
        st.error(str(exc))
        st.caption("Start the service with run.cmd or see the README for separate launch commands.")
    st.divider()
    st.caption("SmartShelf AI · This system provides an AI estimate, not a food-safety guarantee.")


main()
