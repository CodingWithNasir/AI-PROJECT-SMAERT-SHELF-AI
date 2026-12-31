"""HTTP API for model inference, local scan history and analytics."""

import base64
import json
from typing import Annotated

from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.responses import FileResponse

from backend.schemas import CatalogResponse, FreshnessResponse, ScanRecord
from backend import model_resources
from backend.chat_routes import router as chat_router
from backend.kaggle_routes import router as kaggle_router
from backend.workspace_routes import router as workspace_router
from src import history
from src.analytics import scans_frame, summary
from src.config import MAX_UPLOAD_BYTES, ROOT
from src.recommendations import get_storage_recommendation
from src.uploads import validate_image_file


app = FastAPI(title="SmartShelf AI API", version="1.0.0",
              description="Food identification, fruit freshness, scan history and analytics.")
app.include_router(chat_router)
app.include_router(kaggle_router)
app.include_router(workspace_router)


def read_image(file: UploadFile) -> tuple[str, bytes]:
    filename = file.filename or ""
    content = file.file.read(MAX_UPLOAD_BYTES + 1)
    try:
        validate_image_file(filename, content)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return filename, content


def serialize_scan(scan: dict) -> dict:
    record = dict(scan)
    record["thumbnail_base64"] = base64.b64encode(record.pop("thumbnail")).decode("ascii")
    record["probabilities"] = json.loads(record["probabilities"])
    return record


@app.get("/health", tags=["Service"])
def health():
    return {"status": "ok", "service": "smartshelf-api", "workspace_version": 1}


@app.post("/v1/predictions/freshness", response_model=FreshnessResponse, tags=["Predictions"])
def predict_freshness(request: Request, file: Annotated[UploadFile, File()], save: bool = False):
    from src.scanner import analyze_image

    filename, content = read_image(file)
    freshness, fruit = analyze_image(model_resources.scanners(), filename, content)
    scan_id = history.save_scan(content, freshness, fruit) if save else None
    return {"freshness": freshness, "fruit": fruit,
            "recommendation": get_storage_recommendation(freshness["label"]), "scan_id": scan_id}


@app.post("/v1/predictions/catalog", response_model=CatalogResponse, tags=["Predictions"])
def predict_catalog(request: Request, file: Annotated[UploadFile, File()], save: bool = False):
    from src.catalog import identify_item

    filename, content = read_image(file)
    item = identify_item(model_resources.catalog(), filename, content)
    scan_id = history.save_identification(content, item) if save else None
    return {"item": item, "scan_id": scan_id}


@app.get("/v1/scans", response_model=list[ScanRecord], tags=["History"])
def scans():
    return [serialize_scan(scan) for scan in history.list_scans()]


@app.delete("/v1/scans/{scan_id}", tags=["History"])
def delete_scan(scan_id: int):
    if not any(scan["id"] == scan_id for scan in history.list_scans()):
        raise HTTPException(status_code=404, detail="Scan not found.")
    history.delete_scan(scan_id)
    return {"deleted": scan_id}


@app.delete("/v1/scans", tags=["History"])
def clear_scans():
    history.clear_scans()
    return {"status": "cleared"}


@app.get("/v1/analytics", tags=["Analytics"])
def analytics():
    frame = scans_frame(history.list_scans())
    return summary(frame)


@app.get("/v1/models", tags=["Models"])
def model_info():
    paths = {"freshness": ROOT / "artifacts/evaluation/classification_report.json",
             "fruit": ROOT / "models/fruit_evaluation.json",
             "catalog": ROOT / "models/catalog_evaluation.json"}
    return {name: json.loads(path.read_text(encoding="utf-8")) if path.exists() else None
            for name, path in paths.items()}


@app.get("/v1/catalog", tags=["Models"])
def catalog_labels(request: Request):
    return {"items": json.loads((ROOT / "models/catalog_names.json").read_text(encoding="utf-8"))}


@app.get("/v1/models/freshness/confusion-matrix", tags=["Models"])
def confusion_matrix():
    path = ROOT / "artifacts/evaluation/confusion_matrix.png"
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Evaluation image not found.")
    return FileResponse(path, media_type="image/png")
