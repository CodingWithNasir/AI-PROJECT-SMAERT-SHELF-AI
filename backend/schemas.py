"""Response contracts for SmartShelf predictions and scan records."""

from pydantic import BaseModel


class Score(BaseModel):
    label: str
    probability: float


class Prediction(BaseModel):
    label: str
    confidence: float
    top_predictions: list[Score]


class FreshnessResponse(BaseModel):
    freshness: Prediction
    fruit: Prediction
    recommendation: str
    scan_id: int | None = None


class CatalogResponse(BaseModel):
    item: Prediction
    scan_id: int | None = None


class ScanRecord(BaseModel):
    id: int
    created_at: str
    fruit: str
    fruit_confidence: float
    freshness: str
    confidence: float
    probabilities: list[Score]
    thumbnail_base64: str
