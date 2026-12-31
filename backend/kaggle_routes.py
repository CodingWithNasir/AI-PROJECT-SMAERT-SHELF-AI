"""Local Kaggle download and dataset preparation endpoints."""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from backend import kaggle_data

router = APIRouter(prefix="/v1/datasets", tags=["Dataset Hub"])


class DownloadRequest(BaseModel):
    handle: str = Field(min_length=1, max_length=500)


class FolderMapping(BaseModel):
    folder: str = Field(max_length=1000)
    label: str = Field(min_length=1, max_length=100)


class PrepareRequest(BaseModel):
    handle: str = Field(max_length=500)
    name: str = Field(min_length=1, max_length=100)
    task: str = Field(pattern="^(identity|freshness)$")
    per_class: int = Field(ge=10, le=20)
    mapping: list[FolderMapping] = Field(min_length=1, max_length=100)


@router.get("")
def list_datasets():
    return kaggle_data.downloads()


@router.get("/inspect")
def inspect(handle: str):
    try:
        return kaggle_data.inspect(handle)
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc


@router.post("/download")
def download(body: DownloadRequest):
    try:
        return kaggle_data.download(body.handle)
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc


@router.get("/folders")
def folders(handle: str):
    try:
        return kaggle_data.image_folders(handle)
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc


@router.post("/prepare")
def prepare(body: PrepareRequest):
    try:
        return kaggle_data.prepare(body.handle, body.name, [item.model_dump() for item in body.mapping],
                                   body.per_class, body.task)
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc


@router.get("/prepared")
def prepared():
    root = kaggle_data.PREPARED
    if not root.exists():
        return []
    return [{"name": p.name, "path": str(p)} for p in sorted(root.iterdir())
            if p.is_dir() and not p.name.startswith(".") and (p / "provenance.json").is_file()]
