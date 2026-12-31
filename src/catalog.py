"""Food catalog inference using a separately trained item classifier."""

import json

from src.config import ROOT

CATALOG_MODEL = ROOT / "models/catalog_classifier.keras"
CATALOG_NAMES = ROOT / "models/catalog_names.json"
FRESHNESS_SUPPORTED = frozenset(("apple", "banana", "orange"))


def load_catalog():
    from src.inference import load_classifier

    names = json.loads(CATALOG_NAMES.read_text(encoding="utf-8"))
    model = load_classifier(CATALOG_MODEL)
    if model.output_shape[-1] != len(names):
        raise ValueError("Catalog model and labels do not match.")
    return model, names


def identify_item(resources, filename, content):
    from src.inference import get_top_predictions
    from src.preprocess import preprocess_uploaded_image

    model, names = resources
    batch = preprocess_uploaded_image(filename, content)
    scores = model(batch, training=False).numpy()[0]
    ranked = get_top_predictions(scores, names)
    return {"label": ranked[0]["label"], "confidence": ranked[0]["probability"],
            "top_predictions": ranked}
