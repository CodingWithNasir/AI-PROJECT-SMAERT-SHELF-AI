"""Image validation and the shared training/inference transform."""

import cv2
import numpy as np
import tensorflow as tf

from src.config import IMG_SIZE
from src.uploads import validate_image_file


def preprocess_rgb(image):
    """Resize an RGB image and apply MobileNetV2 preprocessing once."""
    image = tf.image.resize(tf.cast(image, tf.float32), IMG_SIZE)
    return tf.keras.applications.mobilenet_v2.preprocess_input(image)


def preprocess_uploaded_image(filename, content):
    """Return a batched model input from validated upload bytes."""
    validate_image_file(filename, content)
    image = tf.io.decode_image(content, channels=3, expand_animations=False)
    return tf.expand_dims(preprocess_rgb(image), axis=0)


def preview_rgb(content):
    """Decode image bytes as RGB for display using OpenCV."""
    image = cv2.imdecode(np.frombuffer(content, dtype=np.uint8), cv2.IMREAD_COLOR)
    if image is None:
        raise ValueError("Image preview could not be decoded.")
    return cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
