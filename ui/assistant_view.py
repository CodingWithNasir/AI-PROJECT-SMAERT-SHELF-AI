"""Persistent chat workspace for Shelf Assistant."""

import json

import streamlit as st

from src import api_client as api
from ui.views import navigate, page_header

SUGGESTIONS = (
    "Summarize my saved scans",
    "Which items need inspection?",
    "What foods can I identify?",
    "Explain the model accuracy",
)


def new_chat():
    st.session_state.assistant_chat_id = None
    st.session_state.pop("assistant_pending", None)


def open_chat(chat_id):
    st.session_state.assistant_chat_id = chat_id


def suggest(question):
    st.session_state.assistant_pending = question


SOURCE_PAGES = {"scan-history": "Scan History", "history": "Scan History",
                "freshness": "Freshness Detection", "catalog": "Food & Drink Lab",
                "storage": "Food Waste Insights", "waste": "Food Waste Insights",
                "models": "AI Model Information", "model-reports": "AI Model Information",
                "api": "About Project", "help": "Dashboard"}


def sources_view(sources, message_id):
    if sources:
        with st.expander("Sources used"):
            for item in sources:
                st.caption(item["title"])
                if page := SOURCE_PAGES.get(item["id"]):
                    st.button(f"Open {page}", key=f'source_{message_id}_{item["id"]}',
                              on_click=navigate, args=(page,))


def render_message(message):
    role = message["role"]
    avatar = ":material/auto_awesome:" if role == "assistant" else ":material/person:"
    with st.chat_message(role, avatar=avatar):
        st.markdown(message["content"])
        if role == "assistant":
            st.caption("Local language model" if message["mode"] == "local" else "Workspace guidance")
            sources_view(message["sources"], message["id"])
            left, right, _ = st.columns([1, 1, 4])
            for col, rating, label in ((left, 1, "Helpful"), (right, -1, "Not helpful")):
                if col.button(label, key=f'feedback_{message["id"]}_{rating}',
                              type="primary" if message["feedback"] == rating else "secondary"):
                    api.request("POST", f'/v1/assistant/messages/{message["id"]}/feedback', json={"rating": rating})
                    st.toast("Feedback saved")
                    st.rerun()


def assistant_page():
    page_header("Shelf Assistant", "Ask questions about scans, food guidance and the SmartShelf workspace.", "INTELLIGENCE")
    st.html('<div class="shelf-assistant-hero"><div class="assistant-orb"><span>✦</span></div>'
            '<div><small>SMARTSHELF INTELLIGENCE</small><strong>Your workspace copilot</strong>'
            '<p>Explore your scan data and find guidance with sources.</p></div></div>')
    status = api.get_json("/v1/assistant/status")
    chats = api.get_json("/v1/assistant/conversations")
    current = st.session_state.get("assistant_chat_id")
    if current and not any(chat["id"] == current for chat in chats):
        new_chat()
        current = None
    left, right = st.columns([1, 3], gap="large")
    with left:
        with st.container(border=True):
            st.markdown("#### Conversations")
            st.button("New chat", icon=":material/edit_square:", width="stretch", on_click=new_chat)
            search = st.text_input("Find a conversation", placeholder="Search titles").strip().lower()
            filtered = [chat for chat in chats if search in chat["title"].lower()]
            for chat in filtered[:30]:
                st.button(chat["title"], key=f'open_{chat["id"]}', width="stretch",
                          type="primary" if chat["id"] == current else "secondary",
                          on_click=open_chat, args=(chat["id"],))
            if not filtered:
                st.caption("Your saved conversations will appear here.")
            if current:
                confirm = st.checkbox("Confirm deletion", key=f"confirm_chat_{current}")
                if st.button("Delete conversation", disabled=not confirm):
                    api.request("DELETE", f"/v1/assistant/conversations/{current}")
                    new_chat()
                    st.rerun()
        mode = "grounded"
        if status.get("local_model_ready"):
            choice = st.radio("Response engine", ["Local language model", "Workspace guidance"])
            mode = "local" if choice == "Local language model" else "grounded"
            st.caption(f'Active model: {status["local_model"]}')
        else:
            st.caption("Workspace guidance is active. " + status.get("local_model_status", "Local model unavailable") + ". See README for setup.")
    messages = api.get_json(f"/v1/assistant/conversations/{current}") if current else []
    with right:
        with st.container(border=True):
            if messages:
                for message in messages:
                    render_message(message)
                st.download_button("Export conversation", json.dumps(messages, indent=2),
                                   "smartshelf-chat.json", "application/json")
                if messages[-1]["role"] == "assistant":
                    st.caption("Continue exploring")
                    for question in ("Show my latest scans", "Which items need inspection?"):
                        st.button(question, key=f'follow_{messages[-1]["id"]}_{question}',
                                  on_click=suggest, args=(question,))
            else:
                st.markdown("#### Start a conversation")
                st.caption("Choose a question or type your own below.")
                for i, question in enumerate(SUGGESTIONS):
                    st.button(question, key=f"suggest_{i}", width="stretch", on_click=suggest, args=(question,))
    image_prompt = None
    with st.expander("Analyze an image with the assistant", icon=":material/image:"):
        kind = st.selectbox("Analysis type", ["Catalog identification", "Fruit freshness"])
        upload = st.file_uploader("Choose a JPG or PNG", type=["jpg", "jpeg", "png"], key="assistant_image")
        st.caption("Freshness supports apples, bananas and oranges. Analysis saves a scan and thumbnail to history.")
        if st.button("Analyze and discuss", disabled=upload is None):
            with st.spinner("Analyzing image…"):
                endpoint = "catalog" if kind == "Catalog identification" else "freshness"
                result = api.predict(endpoint, upload.name, upload.getvalue(), save=True)
                image_prompt = f'Explain scan #{result["scan_id"]}'
    typed = st.chat_input("Ask Shelf Assistant…", max_chars=2000)
    pending = st.session_state.pop("assistant_pending", None)
    prompt = image_prompt or typed or pending
    if prompt:
        with st.chat_message("user"):
            st.markdown(prompt)
        meta = {}

        def chunks():
            for event in api.chat_stream(prompt, current, mode):
                if event["type"] == "meta":
                    meta.update(event)
                    st.session_state.assistant_chat_id = event["conversation_id"]
                elif event["type"] == "delta":
                    yield event["text"]
                elif event["type"] == "done":
                    meta.update(event)

        with st.chat_message("assistant", avatar=":material/auto_awesome:"):
            try:
                st.write_stream(chunks())
            except api.ApiError as exc:
                st.error(str(exc))
                return
        if meta.get("message_id"):
            st.rerun()
    st.button("Return to dashboard", icon=":material/dashboard:", on_click=navigate, args=("Dashboard",))
