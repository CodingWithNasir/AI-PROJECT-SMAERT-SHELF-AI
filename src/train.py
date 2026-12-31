"""Train the classifier in two optional stages."""

import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import tensorflow as tf

from src.config import CLASS_NAMES
from src.model_builder import build_mobilenetv2_classifier, compile_model


def train_classifier(train_data, val_data, epochs, backbone_path=None):
    """Train the classification head with a frozen backbone."""
    model = compile_model(build_mobilenetv2_classifier(backbone_path))
    history = model.fit(train_data, validation_data=val_data, epochs=epochs)
    return model, history.history


def fine_tune_classifier(model, train_data, val_data, epochs):
    """Fine tune the last backbone layers while keeping batch normalization frozen."""
    base = next(layer for layer in model.layers if isinstance(layer, tf.keras.Model))
    base.trainable = True
    for layer in base.layers:
        layer.trainable = False
    for layer in base.layers[-30:]:
        if not isinstance(layer, tf.keras.layers.BatchNormalization):
            layer.trainable = True
    compile_model(model, learning_rate=1e-5)
    history = model.fit(train_data, validation_data=val_data, epochs=epochs)
    return history.history


def save_training_artifacts(model, histories, output_dir):
    """Save the model, manifest, measured training history and learning curves."""
    out = Path(output_dir)
    out.mkdir(parents=True, exist_ok=True)
    model.save(out / "classifier.keras")
    (out / "class_names.json").write_text(json.dumps(list(CLASS_NAMES)) + "\n", encoding="utf-8")
    (out / "history.json").write_text(json.dumps(histories, indent=2), encoding="utf-8")
    merged = {key: [v for stage in histories for v in stage.get(key, [])]
              for key in ("loss", "val_loss", "accuracy", "val_accuracy")}
    fig, axes = plt.subplots(1, 2, figsize=(10, 4))
    for ax, key in zip(axes, ("loss", "accuracy")):
        ax.plot(merged[key], label="Train")
        ax.plot(merged["val_" + key], label="Validation")
        ax.set(xlabel="Epoch", ylabel=key.title())
        ax.legend()
    fig.tight_layout()
    fig.savefig(out / "training_curves.png")
    plt.close(fig)
