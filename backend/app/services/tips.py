"""Simple rule-based study recommendations (rules, not ML model output)."""


def get_tips(inputs: dict) -> list[dict]:
    """Return up to 3 tailored, actionable study tips based on the student's inputs."""
    tips: list[dict] = []

    def add(title: str, detail: str, impact: str, metric: str) -> None:
        tips.append({
            "title": title,
            "detail": detail,
            "impact": impact,
            "metric": metric,
        })

    if inputs["attendance"] < 80:
        add(
            "Raise classroom attendance",
            "Aim for at least 85% of classes and labs—consistent sessions strengthen retention.",
            "High Impact",
            "Attendance",
        )
    if inputs["studyHours"] < 14:
        add(
            "Set a structured weekly study rhythm",
            "Add 5–7 focused hours spread across the week using spaced repetition or Pomodoro blocks.",
            "High Impact",
            "Study Hours",
        )
    elif inputs["studyHours"] > 42:
        add(
            "Protect your recovery time",
            "Very long study weeks can lead to burnout. Pair focused blocks with scheduled breaks.",
            "Balance Tip",
            "Study Hours",
        )
    if inputs["practiceTestScore"] < 72:
        add(
            "Add timed mock quizzes each week",
            "Practice tests highlight weak areas fast—review wrong answers right after each set.",
            "High Impact",
            "Practice Test",
        )
    if inputs["previousScore"] < 70:
        add(
            "Close foundational topic gaps first",
            "Revisit prerequisite chapters before advancing to stabilize upcoming exam scores.",
            "Medium Impact",
            "Previous Score",
        )

    # Helpful general tips if fewer than 3 targeted tips were triggered
    add(
        "Track one small goal each week",
        "Log your weekly study hours and attendance, then compare progress every Sunday.",
        "Consistency",
        "Strategy",
    )
    add(
        "Test yourself with active recall",
        "Quizzing yourself from memory reveals what still needs attention faster than re-reading.",
        "Consistency",
        "Strategy",
    )
    add(
        "Keep a short mistake log",
        "Write down repeated errors from quizzes and review that one-page sheet before exams.",
        "Consistency",
        "Strategy",
    )

    return tips[:3]
