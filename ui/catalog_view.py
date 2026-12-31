"""Interactive food and drink catalog workspace."""

import hashlib
import json

import streamlit as st

from src.catalog import FRESHNESS_SUPPORTED
from src import api_client as api
from src.config import ROOT
from src.uploads import validate_image_file
from src.utils import display_label
from ui.views import navigate, page_header

GROUPS = {
    "Fruit": ("apple", "banana", "orange", "grape", "pineapple", "strawberry", "watermelon"),
    "Food": ("carrot", "cookie", "cake", "salad"),
    "Liquid": ("juice",),
}


def gallery(names):
    """Browse examples from the included dataset without copying images."""
    with st.expander("Explore the food collection", expanded=False):
        group = st.radio("Collection", ["All", *GROUPS], horizontal=True)
        choices = names if group == "All" else [name for name in names if name in GROUPS[group]]
        item = st.selectbox("Browse an item", choices, format_func=display_label)
        if item in FRESHNESS_SUPPORTED:
            folders = [ROOT / "data/raw" / split / label for split in ("train", "val", "test")
                       for label in ("fresh", "slightly_spoiled", "spoiled")]
            images = sorted(p for folder in folders for p in folder.glob("*")
                            if p.name.split("_")[0].lower() == item and p.is_file())
        else:
            images = sorted((ROOT / "data/catalog").glob(f"*/{item}/*.jpg"))
        st.caption(f"{len(images)} reference images in the local collection")
        if images:
            for column, image in zip(st.columns(3), images[:3]):
                column.image(str(image), width="stretch")


def catalog_page(names):
    page_header("Food & Drink Lab", "Identify supported foods and drinks and explore the reference collection.", "VISION LAB")
    if not names:
        st.warning("The catalog model is unavailable. See the setup instructions in the README.")
        return
    st.html(f'<div class="shelf-lab-banner"><span>CATALOG VISION</span><strong>{len(names)} supported items</strong>'
            '<small>Fruit, food and juice identification</small></div>')
    if not api.embedded():
        gallery(names)
    with st.container(border=True):
        st.markdown("#### Identify an item")
        upload = st.file_uploader("Upload one food or drink image", type=["jpg", "jpeg", "png"], key="catalog_upload")
        if upload is None:
            st.caption("Use a clear image of one item. The model always chooses among its supported classes.")
            return
        content = upload.getvalue()
        try:
            validate_image_file(upload.name, content)
        except ValueError as exc:
            st.error(str(exc))
            return
        digest = hashlib.sha256(content).hexdigest()
        left, right = st.columns(2)
        left.image(content, caption="Input image", width="stretch")
        with right:
            if st.button("Identify item", type="primary"):
                with st.spinner("Analyzing item…"):
                    try:
                        result = api.predict("catalog", upload.name, content)["item"]
                        st.session_state.catalog_result = (digest, result)
                        st.session_state.catalog_saved = None
                    except (ValueError, RuntimeError) as exc:
                        st.error(f"Identification failed: {exc}")
            last = st.session_state.get("catalog_result")
            if last and last[0] == digest:
                result = last[1]
                st.subheader(display_label(result["label"]))
                st.caption(f'Highest model score · {result["confidence"]:.1%}')
                if result["confidence"] < .6:
                    st.warning("Low confidence. Try a clearer image.")
                for prediction in result["top_predictions"][:5]:
                    st.caption(f'{display_label(prediction["label"])} · {prediction["probability"]:.1%}')
                    st.progress(prediction["probability"])
                if st.button("Save identification", disabled=st.session_state.get("catalog_saved") == digest):
                    try:
                        api.predict("catalog", upload.name, content, save=True)
                        st.session_state.catalog_saved = digest
                        st.toast("Identification saved")
                        st.rerun()
                    except api.ApiError as exc:
                        st.error(str(exc))
                st.download_button("Download identification", json.dumps(result, indent=2),
                                   "smartshelf-identification.json", "application/json")
                if result["label"] in FRESHNESS_SUPPORTED:
                    st.button("Open fruit freshness scanner", on_click=navigate, args=("Freshness Detection",))
    st.caption("Catalog identification does not assess freshness or food safety. Freshness assessment is available for apples, bananas and oranges only.")
