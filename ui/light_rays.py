"""Streamlit wrapper for the locally built React/OGL LightRays hero."""

from pathlib import Path

import streamlit as st

from src.config import ROOT

_COMPONENT_DIR = ROOT / "components" / "smartshelf-light-rays" / "smartshelf_light_rays"
_BUILD_DIR = _COMPONENT_DIR / "frontend" / "build"
_BUNDLES = sorted(_BUILD_DIR.glob("index-*.js"))
if len(_BUNDLES) != 1:
    raise RuntimeError(
        "The LightRays frontend bundle is missing or duplicated. "
        "Build it from components/smartshelf-light-rays/smartshelf_light_rays/frontend."
    )

_JS = "\n" + _BUNDLES[0].read_text(encoding="utf-8") + "\n"
_CSS = (_COMPONENT_DIR / "frontend" / "src" / "LightRaysHero.css").read_text(
    encoding="utf-8"
)

_COMPONENT = st.components.v2.component(
    "smartshelf_light_rays",
    js=_JS,
    html='<div class="react-root"></div>',
    css=_CSS,
)


def light_rays_hero(
    total_scans: int | None,
    average_confidence: str,
    illustration_url: str,
    *,
    key: str,
):
    """Render the dashboard hero with real scan totals and the WebGL rays."""
    return _COMPONENT(
        data={
            "totalScans": total_scans,
            "averageConfidence": average_confidence,
            "illustrationUrl": illustration_url,
        },
        key=key,
        width="stretch",
        height=340,
    )
