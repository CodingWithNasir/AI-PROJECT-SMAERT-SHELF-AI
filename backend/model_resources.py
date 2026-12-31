"""Load trained models on demand, once per API process."""

from functools import lru_cache
from threading import Lock
import logging

from fastapi import HTTPException

_load_lock = Lock()


@lru_cache(maxsize=1)
def _scanners():
    from src.scanner import load_scanners

    return load_scanners()


@lru_cache(maxsize=1)
def _catalog():
    from src.catalog import load_catalog

    return load_catalog()


def scanners():
    with _load_lock:
        try:
            return _scanners()
        except Exception as exc:
            logging.exception("Could not load the fruit models")
            raise HTTPException(503, "Fruit models could not be loaded. Check the model files and server logs.") from exc


def catalog():
    with _load_lock:
        try:
            return _catalog()
        except Exception as exc:
            logging.exception("Could not load the catalog model")
            raise HTTPException(503, "Catalog model could not be loaded. Check the model files and server logs.") from exc
