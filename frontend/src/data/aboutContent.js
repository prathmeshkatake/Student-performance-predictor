/**
 * About page content: project mission and future ML pipeline.
 */

export const ML_PIPELINE_STEPS = [
  {
    step: '01',
    folder: 'dataset/',
    title: 'Data Collection & Cleaning',
    description:
      'Aggregate anonymized historical student metrics—weekly study hours, attendance percentage, prior grades, and practice scores—then handle missing values and outliers.',
    outputs: ['Cleaned CSV', 'Exploratory stats', 'Feature distributions'],
  },
  {
    step: '02',
    folder: 'ml-model/',
    title: 'Training & Evaluation',
    description:
      'Split data into train/test sets, compare baseline linear regression against tree-based ensembles using MAE, RMSE, and R², and export the best serialized model artifact.',
    outputs: ['Model artifact', 'Feature importances', 'Validation metrics'],
  },
  {
    step: '03',
    folder: 'backend/',
    title: 'Prediction REST API',
    description:
      'Wrap the trained model behind a validated HTTP endpoint (e.g. POST /predict) that enforces input bounds, returns predicted score, tier, and explanation weights.',
    outputs: ['Input schema', 'Inference endpoint', 'Error handling'],
  },
  {
    step: '04',
    folder: 'frontend/',
    title: 'Interactive Web Dashboard',
    description:
      'This React + Vite application swaps samplePredictor.js for a live API call—immediately displaying real model predictions with the exact same visual clarity.',
    outputs: ['Live predictions', 'Cohort charts', 'Actionable tips'],
  },
];

export const PROJECT_ROADMAP = [
  {
    phase: 'Phase 1',
    title: 'Frontend Foundation & Interactive UX',
    status: 'complete',
    items: [
      'Mixed light/dark editorial dashboard & landing page',
      'Validated prediction form with weekly study hours',
      'Sample results gauge, radar chart, what-if simulator & history',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Dataset Preparation & EDA',
    status: 'upcoming',
    items: [
      'Curate verified student performance dataset inside dataset/',
      'Document feature correlations and fairness checks',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Machine Learning Modeling',
    status: 'upcoming',
    items: [
      'Benchmark Linear Regression, Random Forest, and Gradient Boosting',
      'Export model + explainability weights inside ml-model/',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'API Integration & Deployment',
    status: 'upcoming',
    items: [
      'Serve model through backend/ REST API',
      'Connect frontend/ service layer and deploy end-to-end',
    ],
  },
];
