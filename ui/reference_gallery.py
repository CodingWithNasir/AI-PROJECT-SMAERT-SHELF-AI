"""Category reference pictures shared by the scanner and catalog."""
import json

import streamlit as st

from src.config import ROOT
from src.utils import display_label

REFERENCE = ROOT / "assets/reference"


def reference_image(label, target=st):
    # Only labels present in the bundled credit manifest can resolve to a file.
    credits = json.loads((REFERENCE / "credits.json").read_text(encoding="utf-8"))
    if label not in credits:
        return
    target.image(str(REFERENCE / (label + ".jpg")), width="stretch",
                 alt=f"Reference picture of {display_label(label)}")
    credit = credits[label]
    target.caption(f'Reference: {display_label(label)} · {credit["credit"]}')
    target.link_button("Image credit", credit["source"])
    if credit.get("license", "").startswith("https://"):
        target.markdown(f'[Image license]({credit["license"]})')


def category_picker(labels, key):
    selected = st.selectbox("Show a category reference", labels, format_func=display_label, key=key)
    reference_image(selected)
    return selected
