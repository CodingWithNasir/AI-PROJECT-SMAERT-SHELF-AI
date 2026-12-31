"""Shared project settings and class order."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IMG_SIZE = (224, 224)
CLASS_NAMES = ("fresh", "slightly_spoiled", "spoiled")
MODEL_PATH = ROOT / "models" / "classifier.keras"
CLASS_PATH = ROOT / "models" / "class_names.json"
CONFIDENCE_THRESHOLD = 0.60
MAX_UPLOAD_BYTES = 10 * 1024 * 1024


def load_class_names(path=CLASS_PATH):
    """Read the class manifest and reject an incompatible ordering."""
    names = json.loads(Path(path).read_text(encoding="utf-8"))
    if names != list(CLASS_NAMES):
        raise ValueError("Class manifest does not match the required class order.")
    return tuple(names)
