"""Download Kaggle datasets and prepare small, labeled image subsets."""

import hashlib
import json
import os
from pathlib import Path
import random
import re
import shutil
import threading
from urllib.parse import urlsplit
from uuid import uuid4

from PIL import Image, UnidentifiedImageError
import requests

from src.config import CLASS_NAMES, ROOT

CACHE = Path.home() / ".cache" / "smartshelf" / "kaggle"
PREPARED = ROOT / "data" / "kaggle_prepared"
EXTENSIONS = {".jpg", ".jpeg", ".png"}
SLUG = re.compile(r"[a-z0-9][a-z0-9_-]{0,99}")
JOBS = {}
LOCK = threading.Lock()
PREPARE_LOCK = threading.Lock()


def normalize_handle(value):
    value = value.strip()
    if "://" in value:
        url = urlsplit(value)
        if url.scheme != "https" or url.hostname not in {"kaggle.com", "www.kaggle.com"}:
            raise ValueError("Use a Kaggle dataset URL or owner/dataset handle.")
        parts = url.path.strip("/").split("/")
        if len(parts) < 3 or parts[0] != "datasets":
            raise ValueError("Use a Kaggle dataset URL.")
        value = "/".join(parts[1:3])
    parts = value.lower().split("/")
    if len(parts) != 2 or not all(SLUG.fullmatch(part) for part in parts):
        raise ValueError("Use an owner/dataset handle, for example moltean/fruits.")
    return "/".join(parts)


def dataset_dir(handle):
    return CACHE.joinpath(*normalize_handle(handle).split("/"))


def inspect(handle):
    """Read public Kaggle metadata before requesting a full download."""
    handle = normalize_handle(handle)
    try:
        response = requests.get("https://www.kaggle.com/api/v1/datasets/view/" + handle, timeout=20)
        response.raise_for_status()
        data = response.json()
        return {"handle": handle, "title": data.get("title", handle),
                "bytes": data.get("totalBytes"), "version": data.get("currentVersionNumber")}
    except (requests.RequestException, ValueError):
        raise ValueError("Public metadata is unavailable. Check the handle or Kaggle access.") from None


def ready(handle):
    return (dataset_dir(handle) / ".smartshelf-ready.json").is_file()


def download(handle):
    handle = normalize_handle(handle)
    target = dataset_dir(handle)
    with LOCK:
        if ready(handle):
            return {"handle": handle, "status": "ready"}
        if JOBS.get(handle, {}).get("status") == "downloading":
            return JOBS[handle]
        JOBS[handle] = {"handle": handle, "status": "downloading"}

    def worker():
        temporary = target.parent / (".download-" + uuid4().hex)
        try:
            import kagglehub

            target.parent.mkdir(parents=True, exist_ok=True)
            kagglehub.dataset_download(handle, output_dir=str(temporary))
            temporary.mkdir(parents=True, exist_ok=True)
            (temporary / ".smartshelf-ready.json").write_text(
                json.dumps({"handle": handle}), encoding="utf-8")
            temporary.rename(target)
            result = {"handle": handle, "status": "ready"}
        except Exception as exc:
            # Do not return exception text: it can contain credentials or signed URLs.
            result = {"handle": handle, "status": "error",
                      "detail": f"Download failed ({type(exc).__name__}). Check connectivity, Kaggle access and credentials."}
            if temporary.exists():
                shutil.rmtree(temporary, ignore_errors=True)
        with LOCK:
            JOBS[handle] = result

    threading.Thread(target=worker, daemon=True).start()
    return {"handle": handle, "status": "downloading"}


def downloads():
    found = {}
    if CACHE.exists():
        for marker in CACHE.glob("*/*/.smartshelf-ready.json"):
            try:
                handle = normalize_handle(marker.parent.relative_to(CACHE).as_posix())
                found[handle] = {"handle": handle, "status": "ready"}
            except ValueError:
                continue
    with LOCK:
        found.update(JOBS)
    return list(found.values())


def image_folders(handle):
    root = dataset_dir(handle)
    if not ready(handle):
        raise ValueError("Download this dataset first.")
    folders = []
    for directory, dirs, files in os.walk(root, followlinks=False):
        dirs[:] = sorted(d for d in dirs if not (Path(directory) / d).is_symlink())
        count = sum(Path(f).suffix.lower() in EXTENSIONS for f in files)
        if count:
            folders.append({"folder": Path(directory).relative_to(root).as_posix(), "count": count})
        if len(folders) >= 5000:
            break
    return folders


def prepare(handle, name, mapping, per_class, task):
    handle = normalize_handle(handle)
    if not ready(handle):
        raise ValueError("Download this dataset first.")
    if not SLUG.fullmatch(name) or name.startswith("_"):
        raise ValueError("Use a lowercase dataset name with letters, numbers, hyphens or underscores.")
    if not 10 <= per_class <= 20 or not mapping:
        raise ValueError("Select folders and choose 10 to 20 images per class.")
    labels = [item["label"] for item in mapping]
    if len(set(labels)) != len(labels) or not all(SLUG.fullmatch(label) for label in labels):
        raise ValueError("Each selected folder needs a unique lowercase label.")
    if task == "freshness" and set(labels) != set(CLASS_NAMES):
        raise ValueError("Freshness requires exactly fresh, slightly_spoiled and spoiled.")
    root = dataset_dir(handle).resolve()
    destination = PREPARED / name
    with PREPARE_LOCK:
        if destination.exists():
            raise ValueError("That prepared dataset already exists. Choose a new name.")
        chosen = []
        seen = set()
        folders_seen = set()
        for item in mapping:
            folder = (root / item["folder"]).resolve()
            if not folder.is_relative_to(root) or not folder.is_dir() or folder in folders_seen:
                raise ValueError("Choose distinct folders inside the downloaded dataset.")
            folders_seen.add(folder)
            files = sorted(p for p in folder.iterdir() if p.is_file() and not p.is_symlink()
                           and p.suffix.lower() in EXTENSIONS)
            random.Random(42).shuffle(files)
            samples = []
            for path in files:
                try:
                    with Image.open(path) as image:
                        image.verify()
                    digest = hashlib.sha256(path.read_bytes()).hexdigest()
                except (OSError, ValueError, UnidentifiedImageError, Image.DecompressionBombError):
                    continue
                if digest in seen:
                    continue
                seen.add(digest)
                samples.append((path, digest))
                if len(samples) == per_class:
                    break
            if len(samples) < 10:
                raise ValueError(f'Folder {item["folder"]} has fewer than 10 unique readable images.')
            chosen.append((item["label"], samples))
        PREPARED.mkdir(parents=True, exist_ok=True)
        temporary = PREPARED / (".prepare-" + uuid4().hex)
        manifest = {"source": "kaggle:" + handle, "task": task, "images": []}
        counts = {}
        try:
            for label, samples in chosen:
                n = len(samples)
                counts[label] = n
                for i, (path, digest) in enumerate(samples):
                    split = "train" if i < int(n * .6) else "val" if i < int(n * .8) else "test"
                    out = temporary / split / label / (digest + path.suffix.lower())
                    out.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(path, out)
                    manifest["images"].append({"file": out.relative_to(temporary).as_posix(),
                                               "source_file": path.relative_to(root).as_posix(),
                                               "sha256": digest})
            (temporary / "provenance.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
            temporary.rename(destination)
        finally:
            if temporary.exists():
                shutil.rmtree(temporary, ignore_errors=True)
    return {"name": name, "path": str(destination), "counts": counts}
