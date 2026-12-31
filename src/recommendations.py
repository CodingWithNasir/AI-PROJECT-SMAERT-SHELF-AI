"""Rule based guidance for each predicted freshness class."""

from src.config import CONFIDENCE_THRESHOLD

RECOMMENDATIONS = {
    "fresh": "Store in a clean, cool place or refrigerator crisper; keep away from damaged fruit.",
    "slightly_spoiled": "Consume within 24–48 hours; remove localized damaged areas; store separately from fresh fruit.",
    "spoiled": "Do not consume; discard or compost; clean the storage area.",
}

FRUIT_STORAGE = {
    "apple": "Keep apples cool and separate from sensitive produce as they release ethylene.",
    "banana": "Keep bananas at room temperature while ripening, away from other produce.",
    "orange": "Keep oranges in a cool place or refrigerated for longer storage.",
}


def fruit_storage_tip(fruit):
    """Return general storage guidance for a supported fruit."""
    return FRUIT_STORAGE.get(fruit, "")


def get_confidence_level(confidence):
    """Identify predictions below the configured confidence threshold."""
    return "Low" if confidence < CONFIDENCE_THRESHOLD else "Acceptable"


def get_storage_recommendation(label):
    """Return the storage rule for a known class."""
    return RECOMMENDATIONS[label]
