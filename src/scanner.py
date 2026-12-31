"""Run the two trained classifiers on the same preprocessed image."""

import json

import numpy as np

from src.config import CLASS_NAMES, MODEL_PATH, ROOT, load_class_names
from src.inference import get_top_predictions, load_classifier
from src.preprocess import preprocess_uploaded_image

FRUIT_MODEL_PATH = ROOT / "models/fruit_classifier.keras"
FRUIT_NAMES_PATH = ROOT / "models/fruit_names.json"


def load_scanners():
    """Load both saved models and verify their class order."""
    fruits = json.loads(FRUIT_NAMES_PATH.read_text(encoding="utf-8"))
    if fruits != ["apple", "banana", "orange"]:
        raise ValueError("Fruit class order does not match the trained model.")
    return load_classifier(MODEL_PATH), load_classifier(FRUIT_MODEL_PATH), load_class_names(), fruits


def analyze_image(resources, filename, content):
    """Return freshness and fruit predictions from the saved models."""
    freshness_model, fruit_model, freshness_names, fruit_names = resources
    batch = preprocess_uploaded_image(filename, content)
    freshness_scores = np.asarray(freshness_model(batch, training=False))[0]
    fruit_scores = np.asarray(fruit_model(batch, training=False))[0]
    freshness = get_top_predictions(freshness_scores, freshness_names)
    fruits = get_top_predictions(fruit_scores, fruit_names)
    return ({"label": freshness[0]["label"], "confidence": freshness[0]["probability"],
             "top_predictions": freshness},
            {"label": fruits[0]["label"], "confidence": fruits[0]["probability"], "top_predictions": fruits})
