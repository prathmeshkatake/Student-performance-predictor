/**
 * Sample Prediction Simulator (Frontend Demo Mode Only)
 * ---------------------------------------------------------------------------
 * IMPORTANT: This is NOT a trained ML model. It computes an illustrative,
 * deterministic weighted estimate so the UI, charts, and what-if simulator
 * work smoothly before backend/ and ml-model/ are implemented.
 */

export const SAMPLE_WEIGHTS = {
  studyHours: 0.22,        // normalized from 0–40+ hrs/week (capped at 100%)
  attendance: 0.18,        // 0–100%
  previousScore: 0.30,     // 0–100%
  practiceTestScore: 0.30, // 0–100%
};

export const COHORT_BENCHMARK = {
  studyHours: 20,
  attendance: 86,
  previousScore: 76,
  practiceTestScore: 74,
};

export const FORM_PRESETS = [
  {
    id: 'high',
    label: 'High Performer',
    tagline: 'Consistent top-tier habits',
    values: {
      studyHours: 30,
      attendance: 95,
      previousScore: 90,
      practiceTestScore: 92,
    },
  },
  {
    id: 'balanced',
    label: 'Balanced Learner',
    tagline: 'Solid steady trajectory',
    values: {
      studyHours: 19,
      attendance: 86,
      previousScore: 76,
      practiceTestScore: 74,
    },
  },
  {
    id: 'sprint',
    label: 'Exam Sprint',
    tagline: 'High hours, rising tests',
    values: {
      studyHours: 34,
      attendance: 80,
      previousScore: 68,
      practiceTestScore: 81,
    },
  },
  {
    id: 'support',
    label: 'Needs Support',
    tagline: 'Early intervention profile',
    values: {
      studyHours: 7,
      attendance: 62,
      previousScore: 51,
      practiceTestScore: 45,
    },
  },
];

export const DEFAULT_DEMO_INPUT = {
  studyHours: 22,
  attendance: 88,
  previousScore: 79,
  practiceTestScore: 82,
};

const HISTORY_STORAGE_KEY = 'edupulse_sample_history_v1';
const LATEST_STORAGE_KEY = 'edupulse_latest_sample_v1';

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Maps a numeric weekly study-hours input (0–60) onto a 0–100 normalized score
 * with diminishing returns past ~40 hrs/week.
 */
export function normalizeStudyHours(hours) {
  const safe = clamp(Number(hours) || 0, 0, 60);
  if (safe <= 30) {
    return (safe / 30) * 88;
  }
  return clamp(88 + ((safe - 30) / 30) * 12, 0, 100);
}

export function getPerformanceCategory(score) {
  if (score >= 85) {
    return {
      key: 'excellent',
      label: 'Excellent',
      description: 'On track for top-quartile performance with strong mastery across key indicators.',
      color: '#059669',
      brightColor: '#34d399',
      bg: '#ecfdf5',
      border: '#a7f3d0',
    };
  }
  if (score >= 70) {
    return {
      key: 'good',
      label: 'Good',
      description: 'Strong academic standing with targeted room to push into the Excellence tier.',
      color: '#2563eb',
      brightColor: '#60a5fa',
      bg: '#eff6ff',
      border: '#bfdbfe',
    };
  }
  if (score >= 50) {
    return {
      key: 'average',
      label: 'Average',
      description: 'Steady baseline; raising practice test accuracy or study rhythm can boost results quickly.',
      color: '#d97706',
      brightColor: '#fbbf24',
      bg: '#fffbeb',
      border: '#fde68a',
    };
  }
  return {
    key: 'support',
    label: 'Needs Support',
    description: 'At-risk sample profile—early coaching on attendance and structured weekly study is recommended.',
    color: '#e11d48',
    brightColor: '#fb7185',
    bg: '#fff1f2',
    border: '#fecdd3',
  };
}

const LEARNING_FACTS = {
  excellent: 'Fact: Explaining a concept out loud to someone else (the Feynman Technique) helps cement long-term mastery and exposes subtle gaps.',
  good: 'Fact: Reviewing material in short sessions spread over several days (spaced repetition) outperforms cramming for long-term exam retention.',
  average: 'Fact: Self-testing with practice questions improves recall significantly more than passively re-reading notes or highlighting chapters.',
  support: 'Fact: Consistency beats marathon sessions—just 30–45 focused minutes a day with fewer distractions builds stronger momentum than occasional cramming.',
};

const ENCOURAGEMENT_MESSAGES = {
  excellent: 'Outstanding effort! Protect your rest and share what works for you—teaching others deepens your own skill.',
  good: "You're doing well and heading in the right direction. Focus on one small habit this week to level up.",
  average: 'Keep going—your foundation is real. Small, steady improvements in practice tests and attendance add up quickly.',
  support: "Don't be discouraged by a single number. This estimate is a guide to help you pick one easy win to start with today!",
};

export function generateRecommendations(inputs, breakdown) {
  const tips = [];
  const { studyHours, attendance, previousScore, practiceTestScore } = inputs;

  if (studyHours < 14) {
    tips.push({
      title: 'Establish a structured weekly study rhythm',
      detail: `At ${studyHours} hrs/week, adding 5–7 focused hours (Pomodoro blocks or spaced repetition) could yield one of the largest gains in this sample model.`,
      impact: 'High Impact',
      metric: 'Study Hours',
    });
  } else if (studyHours > 42) {
    tips.push({
      title: 'Protect recovery to avoid burnout',
      detail: `You entered ${studyHours} hrs/week. Diminishing returns appear past ~35–40 hours—pair study blocks with active recall and rest.`,
      impact: 'Balance Tip',
      metric: 'Study Hours',
    });
  }

  if (attendance < 80) {
    tips.push({
      title: 'Raise classroom attendance above 85%',
      detail: `Current attendance (${attendance}%) is below the sample cohort average (${COHORT_BENCHMARK.attendance}%). Consistent lectures reinforce practice retention.`,
      impact: 'High Impact',
      metric: 'Attendance',
    });
  }

  if (practiceTestScore < 72) {
    tips.push({
      title: 'Add timed mock quizzes each week',
      detail: `Practice test score (${practiceTestScore}%) carries a 30% weight in this demo estimate. Reviewing wrong answers right after timed sets drives rapid improvement.`,
      impact: 'High Impact',
      metric: 'Practice Test',
    });
  }

  if (previousScore < 70) {
    tips.push({
      title: 'Close foundational topic gaps first',
      detail: `With a previous score of ${previousScore}%, revisiting core prerequisite modules before advancing helps stabilize upcoming exam results.`,
      impact: 'Medium Impact',
      metric: 'Previous Score',
    });
  }

  if (tips.length < 3) {
    const weakest = [...breakdown].sort((a, b) => a.normalized - b.normalized)[0];
    tips.push({
      title: `Optimize your lowest factor: ${weakest.label}`,
      detail: `Your profile is already balanced! Fine-tuning ${weakest.label.toLowerCase()} (currently ${Math.round(weakest.normalized)}/100 normalized) offers the clearest next step toward 90+.`,
      impact: 'Growth Lever',
      metric: weakest.label,
    });
  }

  if (tips.length < 3) {
    tips.push({
      title: 'Track weekly progress with micro-goals',
      detail: 'Use the interactive What-If simulator above to benchmark how adding just 2–3 study hours or +5% on practice tests shifts your projected tier.',
      impact: 'Consistency',
      metric: 'Strategy',
    });
  }

  return tips.slice(0, 3);
}

/**
 * Computes a clearly labeled sample prediction payload.
 */
export function runSamplePrediction(rawInputs, meta = {}) {
  const inputs = {
    studyHours: clamp(Number(rawInputs.studyHours), 0, 60),
    attendance: clamp(Number(rawInputs.attendance), 0, 100),
    previousScore: clamp(Number(rawInputs.previousScore), 0, 100),
    practiceTestScore: clamp(Number(rawInputs.practiceTestScore), 0, 100),
  };

  const normalizedHours = normalizeStudyHours(inputs.studyHours);

  const studyContrib = normalizedHours * SAMPLE_WEIGHTS.studyHours;
  const attendanceContrib = inputs.attendance * SAMPLE_WEIGHTS.attendance;
  const prevContrib = inputs.previousScore * SAMPLE_WEIGHTS.previousScore;
  const practiceContrib = inputs.practiceTestScore * SAMPLE_WEIGHTS.practiceTestScore;

  // Slight synergy bonus when study consistency and practice reinforce each other
  const synergy =
    normalizedHours >= 65 && inputs.practiceTestScore >= 75
      ? 2.2
      : normalizedHours < 30 && inputs.attendance < 65
        ? -2.0
        : 0;

  const rawScore = studyContrib + attendanceContrib + prevContrib + practiceContrib + synergy;
  const predictedScore = Math.round(clamp(rawScore, 0, 100));
  const category = getPerformanceCategory(predictedScore);

  const breakdown = [
    {
      key: 'practiceTestScore',
      label: 'Practice Test Score',
      rawValue: `${inputs.practiceTestScore}%`,
      normalized: inputs.practiceTestScore,
      weight: Math.round(SAMPLE_WEIGHTS.practiceTestScore * 100),
      points: Number(practiceContrib.toFixed(1)),
      color: '#6366f1',
      brightColor: '#818cf8',
    },
    {
      key: 'previousScore',
      label: 'Previous Academic Score',
      rawValue: `${inputs.previousScore}%`,
      normalized: inputs.previousScore,
      weight: Math.round(SAMPLE_WEIGHTS.previousScore * 100),
      points: Number(prevContrib.toFixed(1)),
      color: '#7c3aed',
      brightColor: '#a78bfa',
    },
    {
      key: 'studyHours',
      label: 'Study Hours / Week',
      rawValue: `${inputs.studyHours} hrs/wk`,
      normalized: Math.round(normalizedHours),
      weight: Math.round(SAMPLE_WEIGHTS.studyHours * 100),
      points: Number(studyContrib.toFixed(1)),
      color: '#0891b2',
      brightColor: '#22d3ee',
    },
    {
      key: 'attendance',
      label: 'Attendance Rate',
      rawValue: `${inputs.attendance}%`,
      normalized: inputs.attendance,
      weight: Math.round(SAMPLE_WEIGHTS.attendance * 100),
      points: Number(attendanceContrib.toFixed(1)),
      color: '#059669',
      brightColor: '#34d399',
    },
  ];

  const comparison = [
    {
      metric: 'Study Hrs*',
      student: Math.round(normalizedHours),
      cohort: Math.round(normalizeStudyHours(COHORT_BENCHMARK.studyHours)),
    },
    {
      metric: 'Attendance',
      student: inputs.attendance,
      cohort: COHORT_BENCHMARK.attendance,
    },
    {
      metric: 'Previous',
      student: inputs.previousScore,
      cohort: COHORT_BENCHMARK.previousScore,
    },
    {
      metric: 'Practice',
      student: inputs.practiceTestScore,
      cohort: COHORT_BENCHMARK.practiceTestScore,
    },
  ];

  const rangeMin = clamp(predictedScore - 4, 0, 100);
  const rangeMax = clamp(predictedScore + 4, 0, 100);

  return {
    id: meta.id || `DEMO-${Date.now().toString(36).toUpperCase().slice(-5)}`,
    timestamp: meta.timestamp || new Date().toISOString(),
    modelVersion: 'sample-frontend-1.0',
    isSampleDemo: true,
    inputs,
    predictedScore,
    range: { min: rangeMin, max: rangeMax },
    synergyBonus: synergy,
    category,
    breakdown,
    comparison,
    recommendations: generateRecommendations(inputs, breakdown),
    encouragement: ENCOURAGEMENT_MESSAGES[category.key],
    fact: LEARNING_FACTS[category.key],
    warnings: [
      'Backend API is not connected—showing a client-side sample estimate. Start FastAPI on port 8000 for live ML predictions.',
    ],
  };
}

export function saveLatestPrediction(result) {
  try {
    sessionStorage.setItem(LATEST_STORAGE_KEY, JSON.stringify(result));
  } catch {
    // Ignore storage quota / privacy errors
  }
}

export function loadLatestPrediction() {
  try {
    const raw = sessionStorage.getItem(LATEST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loadPredictionHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePredictionToHistory(result) {
  try {
    const existing = loadPredictionHistory().filter((item) => item.id !== result.id);
    const updated = [result, ...existing].slice(0, 8);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [result];
  }
}

export function clearPredictionHistory() {
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
