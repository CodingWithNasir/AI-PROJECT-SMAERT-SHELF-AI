"""Load trained models on demand, once per API process."""

from functools import lru_cache
from threading import Lock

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
        return _scanners()


def catalog():
    with _load_lock:
        return _catalog()
