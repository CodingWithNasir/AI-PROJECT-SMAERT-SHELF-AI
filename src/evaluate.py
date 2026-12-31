"""Evaluate a saved classifier on a held out dataset."""

import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from sklearn.metrics import classification_report, confusion_matrix, ConfusionMatrixDisplay

from src.config import CLASS_NAMES


def evaluate_classifier(model, dataset, output_dir):
    """Compute and save metrics, a report and a confusion matrix plot."""
    truth, predicted = [], []
    for images, labels in dataset:
        scores = model.predict_on_batch(images)
        truth.extend(np.asarray(labels).tolist())
        predicted.extend(np.argmax(scores, axis=1).tolist())
    report = classification_report(truth, predicted, labels=list(range(3)),
                                   target_names=list(CLASS_NAMES), output_dict=True, zero_division=0)
    matrix = confusion_matrix(truth, predicted, labels=list(range(3)))
    out = Path(output_dir)
    out.mkdir(parents=True, exist_ok=True)
    (out / "classification_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    fig, ax = plt.subplots(figsize=(6, 5))
    ConfusionMatrixDisplay(matrix, display_labels=list(CLASS_NAMES)).plot(ax=ax, cmap="Greens", colorbar=False)
    fig.tight_layout()
    fig.savefig(out / "confusion_matrix.png")
    plt.close(fig)
    return report
