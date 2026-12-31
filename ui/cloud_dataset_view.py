"""Browse public Kaggle images and export a compact, session-only dataset."""
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import json
import random
import re
from urllib.parse import quote
from zipfile import ZipFile, ZIP_DEFLATED

from PIL import Image
import requests
import streamlit as st

from backend.kaggle_data import normalize_handle
from ui.dataset_view import PRESETS
from ui.views import page_header

API = "https://www.kaggle.com/api/v1/datasets"
EXTENSIONS = (".jpg", ".jpeg", ".png")


@st.cache_data(ttl=300, max_entries=100, show_spinner=False)
def metadata(handle):
    response = requests.get(f"{API}/view/{handle}", timeout=20)
    response.raise_for_status()
    data = response.json()
    return {"title": data.get("title", handle), "bytes": data.get("totalBytes"),
            "license": data.get("licenseName", "Check on Kaggle")}


@st.cache_data(ttl=300, max_entries=150, show_spinner=False)
def file_page(handle, token):
    params = {"pageSize": 100}
    if token:
        params["pageToken"] = token
    response = requests.get(f"{API}/list/{handle}", params=params, timeout=25)
    response.raise_for_status()
    data = response.json()
    return ([f["name"] for f in data.get("datasetFiles", [])
             if f.get("name", "").lower().endswith(EXTENSIONS)
             and (f.get("totalBytes") or 0) <= 4 * 1024 * 1024],
            data.get("nextPageTokenNullable") or data.get("nextPageToken") or "")


def image_bytes(handle, name):
    """Fetch one public image with a size limit and normalize it for the session."""
    with requests.get(f"{API}/download/{handle}", params={"filename": name},
                      timeout=(10, 30), stream=True) as response:
        response.raise_for_status()
        data = bytearray()
        for chunk in response.iter_content(65536):
            data.extend(chunk)
            if len(data) > 4 * 1024 * 1024:
                raise ValueError("Image exceeds the 4 MB limit.")
    with Image.open(BytesIO(data)) as image:
        image.thumbnail((512, 512))
        output = BytesIO()
        image.convert("RGB").save(output, format="JPEG", quality=85)
        return output.getvalue()


def export_subset(handle, samples):
    out = BytesIO()
    manifest = {"source": f"https://www.kaggle.com/datasets/{handle}",
                "changes": "Resized to at most 512px and converted to JPEG.", "images": []}
    with ZipFile(out, "w", ZIP_DEFLATED) as archive:
        for label, entries in samples.items():
            ordered = list(entries.items())
            random.Random(42).shuffle(ordered)
            for i, (source, content) in enumerate(ordered):
                split = "train" if i < int(len(ordered) * .6) else "val" if i < int(len(ordered) * .8) else "test"
                path = f"{split}/{label}/{i:03}.jpg"
                archive.writestr(path, content)
                manifest["images"].append({"file": path, "source_file": source, "label": label})
        archive.writestr("provenance.json", json.dumps(manifest, indent=2))
    return out.getvalue()


def cloud_dataset_page():
    page_header("Dataset Hub", "Explore public Kaggle datasets and build a compact image subset.", "DATA")
    preset = st.selectbox("Kaggle dataset", list(PRESETS))
    handle_input = st.text_input("Kaggle URL or owner/dataset", value=PRESETS[preset],
                                 key=f"cloud_handle_{preset}")
    if st.button("Open dataset", type="primary"):
        try:
            handle = normalize_handle(handle_input)
            info = metadata(handle)
            st.session_state.hub = {"handle": handle, "info": info, "tokens": [""], "page": 0, "samples": {}}
        except (ValueError, requests.RequestException):
            st.error("Could not open this public Kaggle dataset. Check the handle and try again.")
    hub = st.session_state.get("hub")
    if not hub:
        st.info("Open a dataset to browse its public image files. No Kaggle token is needed for public files.")
        return
    handle, info = hub["handle"], hub["info"]
    st.subheader(info["title"])
    size = f'{info["bytes"] / 1024**3:.2f} GiB' if info["bytes"] is not None else "unknown"
    st.caption(f'Full dataset: {size} · License: {info["license"]}')
    st.link_button("View dataset on Kaggle", f"https://www.kaggle.com/datasets/{quote(handle, safe='/')}")
    try:
        names, next_token = file_page(handle, hub["tokens"][hub["page"]])
    except (ValueError, requests.RequestException):
        st.error("Kaggle could not return this file page. Try again later.")
        return
    left, right = st.columns(2)
    if left.button("Previous page", disabled=hub["page"] == 0):
        hub["page"] -= 1
        st.rerun()
    if right.button("Next page", disabled=not next_token):
        if len(hub["tokens"]) <= hub["page"] + 1:
            hub["tokens"].append(next_token)
        hub["page"] += 1
        st.rerun()
    st.caption(f'File page {hub["page"] + 1}. Pages can contain non-image files.')
    if names:
        preview = st.selectbox("Preview a public image", names, key=f'preview_{handle}_{hub["page"]}')
        if st.button("Show image"):
            try:
                st.image(image_bytes(handle, preview), alt="Selected Kaggle image", width=300)
            except (ValueError, OSError, requests.RequestException):
                st.error("This image could not be retrieved.")
        label = st.text_input("Class label for selected images", placeholder="e.g. fresh").strip().lower()
        selected = st.multiselect("Choose images from this page", names,
                                  max_selections=20, key=f"files_{handle}_{hub['page']}")
        if st.button("Add selected images", disabled=not (selected and re.fullmatch(r"[a-z0-9_-]{1,60}", label))):
            samples = hub["samples"]
            existing = samples.get(label, {})
            unique = [n for n in selected if n not in existing]
            other_files = {name for cls, entries in samples.items() if cls != label for name in entries}
            if any(name in other_files for name in unique):
                st.error("An image already belongs to another class in this subset.")
            elif len(existing) + len(unique) > 20 or (label not in samples and len(samples) >= 10):
                st.error("Use at most 20 images per class and 10 classes per subset.")
            else:
                try:
                    with st.spinner("Fetching selected public images…"):
                        with ThreadPoolExecutor(max_workers=4) as pool:
                            contents = list(pool.map(lambda n: image_bytes(handle, n), unique))
                    samples.setdefault(label, {}).update(zip(unique, contents))
                    st.success(f"Added {len(unique)} images to {label}.")
                except (ValueError, OSError, requests.RequestException):
                    st.error("Some images could not be fetched. No images from this batch were added.")
    else:
        st.info("No supported images on this page. Try the next page.")
    samples = hub["samples"]
    if samples:
        st.subheader("Your compact subset")
        for label, images in samples.items():
            st.write(f"{label}: {len(images)} / 20 images")
        if any(len(images) < 10 for images in samples.values()):
            st.caption("Add at least 10 images per class for useful train, validation and test splits.")
        st.download_button("Download labeled dataset ZIP", export_subset(handle, samples),
                           file_name="smartshelf-kaggle-subset.zip", mime="application/zip")
        st.caption("The ZIP contains train, val and test folders and source credits. Review the publisher's license and related images before training.")
        if st.button("Clear this session's subset"):
            hub["samples"] = {}
            st.rerun()
