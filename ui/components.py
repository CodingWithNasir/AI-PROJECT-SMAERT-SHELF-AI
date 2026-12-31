"""Reusable Streamlit interface components."""

import pandas as pd
import streamlit as st

from src.recommendations import get_confidence_level, get_storage_recommendation
from src.utils import display_label


def render_header():
    """Display the application title and purpose."""
    st.markdown('<div class="shelf-eyebrow">SE-314L · ARTIFICIAL INTELLIGENCE</div>', unsafe_allow_html=True)
    st.title("🍎 Smart Shelf AI")
    st.caption("Fruit freshness classification and food waste awareness")


def render_uploader():
    """Collect an image without writing it to disk."""
    return st.file_uploader("Upload a fruit image", type=["jpg", "jpeg", "png"],
                            help="JPG or PNG, up to 10 MB.")


def render_result(result):
    """Show the predicted class, confidence and class probabilities."""
    import matplotlib.pyplot as plt
    from src.charts import plot_probability_bars
    label = display_label(result["label"])
    confidence = result["confidence"]
    color = {"fresh": "green", "slightly_spoiled": "orange", "spoiled": "red"}[result["label"]]
    st.markdown(f"### :{color}[{label}]")
    st.write(f"Confidence: {confidence:.1%}")
    st.progress(min(max(confidence, 0.0), 1.0))
    if get_confidence_level(confidence) == "Low":
        st.warning("Low confidence. Please retake the image in natural light.")
    fig = plot_probability_bars(result["top_predictions"])
    st.pyplot(fig)
    plt.close(fig)


def render_recommendation(label):
    """Display the rule associated with the predicted class."""
    st.markdown("#### Storage recommendation")
    st.info(get_storage_recommendation(label))


def render_history(history):
    """Show recent predictions from the current session."""
    if history:
        st.markdown("#### Session history")
        st.dataframe(pd.DataFrame(history), hide_index=True, use_container_width=True)
