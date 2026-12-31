"""Load deterministic datasets in the manifest class order."""

from pathlib import Path

import tensorflow as tf

from src.config import CLASS_NAMES
from src.preprocess import preprocess_rgb


def transform_batch(images, labels):
    """Apply the shared image transform while preserving integer labels."""
    return preprocess_rgb(images), labels


def load_split(directory, batch_size=32, shuffle=False):
    """Load one split and apply the same transform used for uploads."""
    directory = Path(directory)
    for name in CLASS_NAMES:
        folder = directory / name
        if not folder.is_dir() or not any(p.is_file() and p.suffix.lower() in {'.jpg', '.jpeg', '.png'} for p in folder.iterdir()):
            raise ValueError(f"Missing images in {folder}")
    dataset = tf.keras.utils.image_dataset_from_directory(
        directory, class_names=list(CLASS_NAMES), label_mode="int",
        image_size=(224, 224), batch_size=batch_size, shuffle=shuffle,
        seed=42 if shuffle else None,
    )
    return dataset.map(transform_batch,
                       num_parallel_calls=tf.data.AUTOTUNE).prefetch(tf.data.AUTOTUNE)


def load_datasets(data_dir, batch_size=32):
    """Return train, validation and test datasets from a raw data directory."""
    root = Path(data_dir)
    return tuple(load_split(root / split, batch_size, split == "train")
                 for split in ("train", "val", "test"))
