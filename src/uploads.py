"""Validate and preview uploads without loading the training framework."""

from io import BytesIO
from pathlib import Path

from PIL import Image, UnidentifiedImageError

from src.config import MAX_UPLOAD_BYTES


def validate_image_file(filename, content):
    """Check the file extension, size and decoded image format."""
    suffix = Path(filename).suffix.lower()
    expected = {".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG"}
    if suffix not in expected:
        raise ValueError("Please upload a JPG, JPEG or PNG image.")
    if not content or len(content) > MAX_UPLOAD_BYTES:
        raise ValueError("Image must be nonempty and no larger than 10 MB.")
    try:
        with Image.open(BytesIO(content)) as image:
            if image.format != expected[suffix]:
                raise ValueError("Image content does not match its file extension.")
            image.verify()
    except (UnidentifiedImageError, OSError, SyntaxError) as exc:
        raise ValueError("The uploaded file is not a supported image.") from exc
    return True


def preview_image(content):
    """Decode validated image bytes for display."""
    try:
        with Image.open(BytesIO(content)) as image:
            return image.convert("RGB")
    except OSError as exc:
        raise ValueError("Image preview could not be decoded.") from exc
