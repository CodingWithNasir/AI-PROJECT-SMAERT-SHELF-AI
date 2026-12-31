"""Rule based guidance for each predicted freshness class."""

from src.config import CONFIDENCE_THRESHOLD

RECOMMENDATIONS = {
    "fresh": "Store in a clean, cool place or refrigerator crisper; keep away from damaged fruit.",
    "slightly_spoiled": "Consume within 24–48 hours; remove localized damaged areas; store separately from fresh fruit.",
    "spoiled": "Do not consume; discard or compost; clean the storage area.",
}


def get_confidence_level(confidence):
    """Identify predictions below the configured confidence threshold."""
    return "Low" if confidence < CONFIDENCE_THRESHOLD else "Acceptable"


def get_storage_recommendation(label):
    """Return the storage rule for a known class."""
    return RECOMMENDATIONS[label]
