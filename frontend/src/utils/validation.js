/**
 * Validation rules for the Student Performance Predictor input form.
 */

export const FIELD_CONFIG = {
  studyHours: {
    name: 'studyHours',
    label: 'Study Hours per Week',
    unit: 'hrs/wk',
    min: 0,
    max: 60,
    step: 0.5,
    placeholder: 'e.g. 20',
    helper: 'Total focused study hours in a typical week (0–60 hrs/wk).',
  },
  attendance: {
    name: 'attendance',
    label: 'Attendance Rate',
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
    placeholder: 'e.g. 88',
    helper: 'Percentage of classes and labs attended this term (0–100%).',
  },
  previousScore: {
    name: 'previousScore',
    label: 'Previous Academic Score',
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
    placeholder: 'e.g. 79',
    helper: 'Most recent term or midterm overall percentage (0–100%).',
  },
  practiceTestScore: {
    name: 'practiceTestScore',
    label: 'Practice Test Score',
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
    placeholder: 'e.g. 82',
    helper: 'Average score on mock quizzes or practice exams (0–100%).',
  },
};

export function validateField(name, rawValue) {
  const cfg = FIELD_CONFIG[name];
  if (!cfg) return '';

  if (rawValue === '' || rawValue === null || rawValue === undefined) {
    return `${cfg.label} is required.`;
  }

  const num = Number(rawValue);
  if (Number.isNaN(num) || !Number.isFinite(num)) {
    return `Enter a valid number for ${cfg.label.toLowerCase()}.`;
  }

  if (num < cfg.min) {
    return `${cfg.label} cannot be less than ${cfg.min}${cfg.unit === '%' ? '%' : ` ${cfg.unit}`}.`;
  }

  if (num > cfg.max) {
    return `${cfg.label} cannot exceed ${cfg.max}${cfg.unit === '%' ? '%' : ` ${cfg.unit}`}.`;
  }

  return '';
}

export function validateAllFields(values) {
  const errors = {};
  Object.keys(FIELD_CONFIG).forEach((key) => {
    const err = validateField(key, values[key]);
    if (err) errors[key] = err;
  });
  return errors;
}
