"""Small shared presentation helpers."""


def display_label(label):
    """Convert a manifest label into a readable title."""
    return label.replace("_", " ").title()
