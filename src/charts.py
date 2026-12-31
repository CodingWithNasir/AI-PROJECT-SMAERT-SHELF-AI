"""Matplotlib charts for the application."""

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

from src.config import CLASS_NAMES
from src.utils import display_label

COLORS = ("#27834A", "#D18B24", "#C64949")


def plot_probability_bars(top_predictions):
    """Create a horizontal probability chart in the fixed class order."""
    values = {item["label"]: item["probability"] for item in top_predictions}
    fig, ax = plt.subplots(figsize=(6, 2.8))
    bars = ax.barh([display_label(n) for n in CLASS_NAMES],
                   [values[n] for n in CLASS_NAMES], color=COLORS)
    ax.set_xlim(0, 1.14)
    ax.set_xticks([0, .25, .5, .75, 1], ["0%", "25%", "50%", "75%", "100%"])
    ax.bar_label(bars, labels=[f"{values[n]:.1%}" for n in CLASS_NAMES], padding=4)
    ax.invert_yaxis()
    fig.tight_layout()
    return fig
