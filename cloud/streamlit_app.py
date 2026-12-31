"""Streamlit Community Cloud entry point."""

import os
from pathlib import Path
import runpy
import sys
from uuid import uuid4

import streamlit as st

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
os.environ["SMART_SHELF_OLLAMA_MODEL"] = ""

from src import api_client

if "cloud_session_id" not in st.session_state:
    st.session_state.cloud_session_id = uuid4().hex
api_client.use_embedded(st.session_state.cloud_session_id)
runpy.run_path(str(Path(__file__).resolve().parents[1] / "app.py"), run_name="__main__")
