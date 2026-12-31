"""Kaggle dataset downloads and compact image preparation."""

import re

import streamlit as st

from src import api_client as api
from ui.views import page_header

PRESETS = {
    "Custom dataset": "",
    "Fresh and rotten fruits": "sriramr/fruits-fresh-and-rotten-for-classification",
    "Fruits 360": "moltean/fruits",
    "Fruits and vegetables": "muhriddinmuxiddinov/fruits-and-vegetables-dataset",
}


def dataset_page():
    page_header("Dataset Hub", "Download Kaggle images and prepare compact datasets for review.", "DATA")
    with st.container(border=True):
        st.markdown("### Kaggle downloads")
        st.caption("Downloads can be large. Kaggle access and dataset licenses depend on the publisher.")
        preset = st.selectbox("Dataset example", list(PRESETS))
        with st.form("kaggle_download"):
            handle = st.text_input("Kaggle URL or owner/dataset", value=PRESETS[preset],
                                   key=f"kaggle_handle_{preset}")
            submitted = st.form_submit_button("Check dataset size", type="primary")
        if submitted:
            st.session_state.kaggle_preview = api.request(
                "GET", "/v1/datasets/inspect", params={"handle": handle}).json()
        preview = st.session_state.get("kaggle_preview")
        if preview:
            size = f'{preview["bytes"] / 1024**3:.2f} GiB' if preview.get("bytes") is not None else "unknown"
            st.write(f'**{preview["title"]}** · {size} reported dataset size')
            st.caption("The download fetches the full dataset. Preparing a subset afterward limits the project files.")
            if st.button("Download full dataset", type="primary"):
                result = api.request("POST", "/v1/datasets/download", json={"handle": preview["handle"]}).json()
                st.info(f'{result["handle"]}: {result["status"]}')
                st.session_state.pop("kaggle_preview", None)
        st.button("Refresh download status", icon=":material/refresh:")
        downloads = api.get_json("/v1/datasets")
        for item in downloads:
            st.write(f'**{item["handle"]}** — {item["status"]}')
            if item.get("detail"):
                st.warning(item["detail"])
        st.caption("Downloads are cached in your user folder. If Kaggle requires login, configure a token as described in README.")

    ready = [item["handle"] for item in downloads if item["status"] == "ready"]
    if ready:
        with st.container(border=True):
            st.markdown("### Prepare an image subset")
            handle = st.selectbox("Downloaded dataset", ready)
            folders = api.request("GET", "/v1/datasets/folders", params={"handle": handle}).json()
            if not folders:
                st.info("No JPG, JPEG or PNG folders were found in this dataset.")
            else:
                counts = {item["folder"]: item["count"] for item in folders}
                selected = st.multiselect("Image folders to include", list(counts),
                                          format_func=lambda p: f"{p} ({counts[p]} images)")
                task = st.selectbox("Label type", ["identity", "freshness"])
                per_class = st.slider("Maximum images per class", 10, 20, 15)
                name = st.text_input("New dataset name", placeholder="kaggle_fruit_sample").strip().lower()
                mapping = []
                for folder in selected:
                    key = f"{handle}:{folder}:{task}"
                    if task == "freshness":
                        label = st.selectbox(f"Freshness label for {folder}",
                                             ["Choose label", "fresh", "slightly_spoiled", "spoiled"], key=key)
                    else:
                        default = re.sub(r"[^a-z0-9_-]+", "_", folder.split("/")[-1].lower()).strip("_-")
                        label = st.text_input(f"Item label for {folder}", value=default, key=key).strip().lower()
                    mapping.append({"folder": folder, "label": label})
                st.caption("Each folder represents one class. Select a single source split where possible and review labels before training.")
                if st.button("Prepare dataset", type="primary", disabled=not (name and mapping)):
                    result = api.request("POST", "/v1/datasets/prepare",
                                         json={"handle": handle, "name": name, "task": task,
                                               "per_class": per_class, "mapping": mapping}).json()
                    st.success(f'Prepared {result["name"]}: {result["counts"]}')
    else:
        st.info("Download a dataset to inspect its image folders.")

    prepared = api.get_json("/v1/datasets/prepared")
    if prepared:
        with st.container(border=True):
            st.markdown("### Prepared datasets")
            for item in prepared:
                st.write(item["name"])
                st.code(item["path"], language=None)
            st.caption("Prepared folders contain train, val, test and provenance.json. Review the samples before using them for training.")
