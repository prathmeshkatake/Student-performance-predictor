"""Converts a numeric score into a performance tier with frontend color tokens."""
from app.config import DATASET_TIERS, DEMO_TIERS

TIER_DETAILS = {
    "excellent": (
        "Excellent",
        "Amazing momentum! Your steady habits put you among the strongest performers—stay curious and keep a healthy balance.",
        "#059669",
        "#34d399",
        "#ecfdf5",
        "#a7f3d0",
    ),
    "good": (
        "Good",
        "Great progress! You already have a solid foundation—a couple of small weekly tweaks can lift you even higher.",
        "#2563eb",
        "#60a5fa",
        "#eff6ff",
        "#bfdbfe",
    ),
    "average": (
        "Average",
        "You are right in the middle of the climb! Consistent practice and small weekly goals turn steady baselines into standout scores.",
        "#d97706",
        "#fbbf24",
        "#fffbeb",
        "#fde68a",
    ),
    "support": (
        "Needs Support",
        "Every top performer started somewhere. This is a snapshot, not a limit—focused attendance and short daily study blocks make a real difference fast.",
        "#e11d48",
        "#fb7185",
        "#fff1f2",
        "#fecdd3",
    ),
}


def get_tier(score: int, use_dataset_tiers: bool = False) -> dict:
    """Return tier metadata matching the React frontend's Badge & color scheme."""
    thresholds = DATASET_TIERS if use_dataset_tiers else DEMO_TIERS
    key = next(name for minimum, name in thresholds if score >= minimum)
    label, description, color, bright, bg, border = TIER_DETAILS[key]
    return {
        "key": key,
        "label": label,
        "description": description,
        "color": color,
        "brightColor": bright,
        "bg": bg,
        "border": border,
    }
