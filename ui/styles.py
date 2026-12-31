"""Apply the SmartShelf visual system to the Streamlit application."""

from pathlib import Path

import streamlit as st


_ATMOSPHERE = st.components.v2.component(
    "smartshelf_workspace_atmosphere",
    js="""
export default function(component) {
  const { data } = component;
  let sheet = document.getElementById("smartshelf-workspace-styles");
  if (!sheet) {
    sheet = document.createElement("style");
    sheet.id = "smartshelf-workspace-styles";
    document.head.appendChild(sheet);
  }
  if (sheet.textContent !== data.css) sheet.textContent = data.css;
  window.smartShelfMotionEnabled = data.motion;
  """ + (Path(__file__).with_name("atmosphere.js").read_text(encoding="utf-8")) + """
}
""",
)


def apply_styles(dark=False, motion=True):
    """Load the local stylesheet and choose the interface palette."""
    css = Path(__file__).with_name("dashboard.css").read_text(encoding="utf-8")
    palette = ("--bg:#0c1511;--surface:#15231b;--soft:#203329;--ink:#edf6ef;"
               "--muted:#b2c6b8;--line:#354b3d;--accent:#6ce1ac;--accent-strong:#91ebbe;"
               "--sidebar-bg:#101f17;--sidebar-soft:#20392a;--sidebar-ink:#edf6ef;"
               "--sidebar-muted:#abc4b2;--sidebar-line:#304738;"
               "--hero-bg:#172e20;--hero-ink:#edf6ef;--hero-muted:#b9cebf;"
               "--hero-card:#203629;--hero-art-bg:radial-gradient(circle at 52% 45%,#28583a 0,#1b402b 55%,#142e20 100%);"
               "--shadow:0 8px 28px #0005;" if dark else
               "--bg:#f8fafc;--surface:#ffffff;--soft:#ecfdf5;--ink:#0f172a;"
               "--muted:#64748b;--line:#dce8e4;--accent:#059669;--accent-strong:#064e3b;"
               "--sidebar-bg:#103528;--sidebar-soft:#1b4b36;--sidebar-ink:#e8f3eb;"
               "--sidebar-muted:#a9c4b4;--sidebar-line:#2c5b42;"
               "--hero-bg:#eaf4ed;--hero-ink:#17372a;--hero-muted:#526e5f;"
               "--hero-card:#ffffff;--hero-art-bg:radial-gradient(circle at 52% 45%,#d6f0df 0,#b9e1c8 50%,#7dbb95 100%);"
               "--shadow:0 7px 22px #173e250d;")
    atmosphere = Path(__file__).with_name("atmosphere.css").read_text(encoding="utf-8")
    reduced = "" if motion else "*,*::before,*::after{animation:none!important;transition-duration:.01ms!important;scroll-behavior:auto!important}"
    scheme = "dark" if dark else "light"
    air_dark = (":root{--air-base:#101d17;--air-mint:#265d43;--air-sage:#354c35;"
                "--air-lime:#39492c;--air-ink:#77ba94;--air-leaf:#77ba94;}"
                if dark else "")
    _ATMOSPHERE(data={
        "css": f":root{{color-scheme:{scheme};{palette}}}{css}{atmosphere}{air_dark}{reduced}",
        "motion": bool(motion),
    }, key="workspace-atmosphere")
