"""Load a trained model and format its predictions."""

import numpy as np
import tensorflow as tf

from src.config import CLASS_NAMES, MODEL_PATH
from src.preprocess import preprocess_uploaded_image


def load_classifier(path=MODEL_PATH):
    """Load a saved classifier without restoring training compilation."""
    return tf.keras.models.load_model(path, compile=False)


def get_top_predictions(probabilities, class_names=CLASS_NAMES):
    """Return all three classes sorted by descending probability."""
    values = np.asarray(probabilities, dtype=float).reshape(-1)
    if len(values) != len(class_names):
        raise ValueError("Probability count does not match class count.")
    return [{"label": class_names[i], "probability": float(values[i])}
            for i in np.argsort(-values, kind="stable")]


def predict_freshness(model, filename, content, class_names=CLASS_NAMES):
    """Predict freshness from upload bytes and return label, score and ranking."""
    batch = preprocess_uploaded_image(filename, content)
    probabilities = np.asarray(model.predict(batch, verbose=0))[0]
    top = get_top_predictions(probabilities, class_names)
    return {"label": top[0]["label"], "confidence": top[0]["probability"], "top_predictions": top}
