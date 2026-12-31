"""Inventory ledger and notification center for the workspace."""

from datetime import date

import streamlit as st

from src import api_client as api
from src.config import CLASS_NAMES
from src.utils import display_label
from src.analytics import display_time
from src.workspace import FRUITS
from ui.views import empty_state, page_header

BASE = "/v1/workspace"


def inventory_page():
    page_header("Smart Inventory", "Manage physical stock separately from model predictions.", "YOUR DATA")
    records = api.get_json(BASE + "/inventory")
    a, b, c = st.columns(3)
    a.metric("Units recorded", sum(r["quantity"] for r in records))
    b.metric("Low stock records", sum(r["quantity"] <= r["low_threshold"] for r in records))
    c.metric("Records to inspect", sum(r["freshness"] != "fresh" for r in records))

    st.subheader("Add inventory")
    with st.form("inventory_add"):
        fruit = st.selectbox("Fruit", FRUITS, format_func=display_label)
        quantity = st.number_input("Quantity (units)", min_value=0, max_value=1000000, value=1, step=1)
        freshness = st.selectbox("Observed freshness", CLASS_NAMES, format_func=display_label)
        added = st.date_input("Date added", value=date.today())
        threshold = st.number_input("Low stock threshold", min_value=0, max_value=1000000, value=3, step=1)
        submit = st.form_submit_button("Add record", type="primary")
    if submit:
        api.request("POST", BASE + "/inventory", json={
            "fruit": fruit, "quantity": quantity, "freshness": freshness,
            "date_added": added.isoformat(), "low_threshold": threshold})
        st.rerun()

    st.subheader("Stock records")
    query = st.text_input("Search inventory", placeholder="Fruit or freshness").strip().lower()
    status = st.selectbox("Filter by freshness", ("All", *CLASS_NAMES), format_func=display_label)
    filtered = [r for r in records if (status == "All" or r["freshness"] == status)
                and query in f'{r["fruit"]} {display_label(r["freshness"])}'.lower()]
    if not filtered:
        empty_state("No matching inventory records.")
        return
    for record in filtered:
        with st.container(border=True, key=f'inventory_card_{record["id"]}'):
            st.markdown(f'**{display_label(record["fruit"])} · {record["quantity"]} units**')
            st.caption(f'{display_label(record["freshness"])} · Added {record["date_added"]}')
            if record["quantity"] <= record["low_threshold"]:
                st.warning("Low stock")
            if record["freshness"] != "fresh":
                st.warning("Inspect this stock before use.")
    by_id = {r["id"]: r for r in filtered}
    selected = st.selectbox("Select a record to edit", list(by_id),
                            format_func=lambda i: f'#{i} · {by_id[i]["fruit"]}')
    record = by_id[selected]
    with st.form(f"inventory_edit_{selected}"):
        fruit = st.selectbox("Fruit", FRUITS, index=FRUITS.index(record["fruit"]), format_func=display_label)
        quantity = st.number_input("Quantity (units)", min_value=0, max_value=1000000, value=record["quantity"], step=1)
        freshness = st.selectbox("Observed freshness", CLASS_NAMES, index=CLASS_NAMES.index(record["freshness"]),
                                 format_func=display_label)
        added = st.date_input("Date added", value=date.fromisoformat(record["date_added"]))
        threshold = st.number_input("Low stock threshold", min_value=0, max_value=1000000,
                                    value=record["low_threshold"], step=1)
        submit = st.form_submit_button("Save changes", type="primary")
    if submit:
        api.request("PUT", f"{BASE}/inventory/{selected}", json={
            "fruit": fruit, "quantity": quantity, "freshness": freshness,
            "date_added": added.isoformat(), "low_threshold": threshold})
        st.rerun()
    confirm = st.checkbox("Confirm deletion of this inventory record", key=f"inventory_delete_confirm_{selected}")
    if st.button("Delete record", disabled=not confirm, key=f"inventory_delete_{selected}"):
        api.request("DELETE", f"{BASE}/inventory/{selected}")
        st.rerun()


def notifications_page(notifications):
    page_header("Notifications", "Review activity, low stock and spoilage alerts.", "YOUR DATA")
    st.metric("Unread notifications", sum(not n["is_read"] for n in notifications))
    a, b = st.columns(2)
    if a.button("Mark all as read", disabled=not notifications):
        api.request("POST", BASE + "/notifications/actions", json={"action": "read_all"})
        st.rerun()
    confirm = b.checkbox("Confirm clearing notifications")
    if b.button("Clear notifications", disabled=not notifications or not confirm):
        api.request("POST", BASE + "/notifications/actions", json={"action": "clear"})
        st.rerun()
    if not notifications:
        empty_state("No notifications yet. Saved scans and inventory changes will appear here.")
    for note in notifications[:100]:
        with st.container(border=True, key=f'notice_{note["id"]}'):
            st.caption(f'{note["kind"].replace("_", " ").title()} · {display_time(note["created_at"])} · '
                       f'{"Read" if note["is_read"] else "Unread"}')
            st.write(note["message"])
            if not note["is_read"] and st.button("Mark as read", key=f'notice_read_{note["id"]}'):
                api.request("POST", BASE + "/notifications/actions",
                            json={"action": "read", "notification_id": note["id"]})
                st.rerun()
    if len(notifications) > 100:
        st.caption("Showing the latest 100 notifications.")


def waste_log():
    """Record actual discarded units independently of model classifications."""
    st.subheader("Measured waste log")
    st.caption("Record actual discarded units. This does not change inventory quantities.")
    records = api.get_json(BASE + "/waste")
    st.metric("Discarded units recorded", sum(r["quantity"] for r in records))
    with st.form("waste_record"):
        fruit = st.selectbox("Fruit discarded", FRUITS, format_func=display_label)
        quantity = st.number_input("Discarded units", min_value=1, max_value=1000000, value=1, step=1)
        recorded = st.date_input("Discard date", value=date.today())
        reason = st.selectbox("Reason", ("spoilage", "damage", "other"), format_func=display_label)
        submit = st.form_submit_button("Record waste")
    if submit:
        api.request("POST", BASE + "/waste", json={"fruit": fruit, "quantity": quantity,
                    "recorded_date": recorded.isoformat(), "reason": reason})
        st.rerun()
    if records:
        import pandas as pd
        frame = pd.DataFrame(records).drop(columns=["id"])
        st.dataframe(frame, hide_index=True, width="stretch")
        st.download_button("Export waste log", frame.to_csv(index=False), "smartshelf-waste.csv", "text/csv")
