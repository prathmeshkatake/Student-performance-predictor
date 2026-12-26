import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  CalendarCheck,
  BookOpenCheck,
  FileSpreadsheet,
  RotateCcw,
  Sparkles,
  Zap,
  ShieldCheck,
  History,
  Cpu,
  WifiOff,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, Badge } from '../components/ui/Card';
import { DemoBanner, PageHeader, BandDivider } from '../components/ui/DemoBanner';
import { FormField } from '../components/ui/FormField';
import { PredictionSummaryCard } from '../components/prediction/PredictionSummaryCard';
import { FIELD_CONFIG, validateField, validateAllFields } from '../utils/validation';
import {
  DEFAULT_DEMO_INPUT,
  FORM_PRESETS,
  runSamplePrediction,
  saveLatestPrediction,
  savePredictionToHistory,
  loadPredictionHistory,
} from '../utils/samplePredictor';
import { fetchModelInfo, predictWithApi } from '../services/api';
import './PredictionFormPage.css';

const FIELD_ICONS = {
  studyHours: Clock,
  attendance: CalendarCheck,
  previousScore: BookOpenCheck,
  practiceTestScore: FileSpreadsheet,
};

export function PredictionFormPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ ...DEFAULT_DEMO_INPUT });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [history] = useState(() => loadPredictionHistory());
  const [submitting, setSubmitting] = useState(false);
  const [apiInfo, setApiInfo] = useState(null);

  useEffect(() => {
    let active = true;
    fetchModelInfo().then((info) => {
      if (active) setApiInfo(info);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleChange = (name, nextValue) => {
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (touched[name] || errors[name]) {
      const msg = validateField(name, nextValue);
      setErrors((prev) => ({ ...prev, [name]: msg }));
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const msg = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const applyPreset = (presetValues) => {
    setValues({ ...presetValues });
    setErrors({});
    setTouched({});
  };

  const handleReset = () => {
    setValues({ ...DEFAULT_DEMO_INPUT });
    setErrors({});
    setTouched({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateAllFields(values);
    setErrors(validationErrors);
    setTouched({
      studyHours: true,
      attendance: true,
      previousScore: true,
      practiceTestScore: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const apiResponse = await predictWithApi(values);
    const result = apiResponse.ok ? apiResponse.data : runSamplePrediction(values);
    setSubmitting(false);

    saveLatestPrediction(result);
    savePredictionToHistory(result);
    navigate('/results', { state: { prediction: result } });
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <div className="predict-page">
      {/* Light Top Band: Form + Live Dark Preview Card */}
      <section className="band band-compact band-light pattern-grid-light">
        <div className="container">
          <PageHeader
            eyebrow={apiInfo?.modelLoaded ? `Live ML Connected · ${apiInfo.version}` : 'Prediction Input'}
            title="Predict Student Performance"
            subtitle="Adjust the four key academic indicators below (using weekly study hours) to get your personalized forecast, encouragement, and learning fact."
            actions={
              apiInfo?.modelLoaded ? (
                <Badge variant="excellent" icon={Cpu}>
                  Live ML API Ready ({apiInfo.version})
                </Badge>
              ) : (
                <Badge variant="slate" icon={WifiOff}>
                  Backend Offline — Demo Fallback
                </Badge>
              )
            }
          />

          <div className="predict-banner-wrap">
            {apiInfo?.modelLoaded ? (
              <DemoBanner
                title="Live ML Backend Connected"
                message={`Predictions come from your trained scikit-learn model (${apiInfo.version}) running on FastAPI. Trained on synthetic data for learning purposes only.`}
              />
            ) : (
              <DemoBanner
                title="Demo Fallback Active"
                message="Start FastAPI (uvicorn app.main:app --reload) in backend/ to switch automatically to your live trained ML model."
              />
            )}
          </div>

          <div className="predict-layout">
            <Card theme="light" padding="lg">
              <div className="preset-section">
                <span className="preset-label">
                  <Zap size={14} aria-hidden="true" />
                  Quick Sample Profiles:
                </span>
                <div className="preset-pills">
                  {FORM_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className="preset-pill"
                      onClick={() => applyPreset(preset.values)}
                      title={preset.tagline}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="predict-form">
                {Object.values(FIELD_CONFIG).map((cfg) => (
                  <FormField
                    key={cfg.name}
                    id={`field-${cfg.name}`}
                    name={cfg.name}
                    label={cfg.label}
                    unit={cfg.unit}
                    min={cfg.min}
                    max={cfg.max}
                    step={cfg.step}
                    placeholder={cfg.placeholder}
                    helper={cfg.helper}
                    value={values[cfg.name]}
                    error={errors[cfg.name]}
                    icon={FIELD_ICONS[cfg.name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                ))}

                <div className="predict-form-actions">
                  <Button type="submit" size="lg" icon={Sparkles} disabled={submitting}>
                    {submitting
                      ? 'Predicting...'
                      : apiInfo?.modelLoaded
                        ? 'Predict with Live ML Model'
                        : 'Generate Sample Prediction'}
                  </Button>
                  <Button type="button" variant="secondary" size="lg" icon={RotateCcw} onClick={handleReset}>
                    Reset
                  </Button>
                </div>
              </form>
            </Card>

            <div className="predict-sidebar">
              <PredictionSummaryCard values={values} hasErrors={hasErrors} />
            </div>
          </div>
        </div>
      </section>

      <BandDivider from="#f8fafc" to="#070b14" />

      {/* Dark Middle Band: Input Guide & Validation Ranges */}
      <section className="band band-compact band-dark pattern-grid-dark">
        <div className="container">
          <div className="predict-guide-head">
            <span className="section-eyebrow is-dark">Input Reference</span>
            <h2>How Each Weekly Metric Is Validated</h2>
          </div>

          <div className="grid grid-4">
            <Card theme="dark" padding="sm">
              <Badge variant="cyan" theme="dark">0–60 hrs/wk</Badge>
              <h3 className="guide-card-title">Study Hours / Week</h3>
              <p className="guide-card-text">
                Accepts half-hour increments (e.g. 18.5). Models diminishing returns beyond ~35–40 hrs/week.
              </p>
            </Card>
            <Card theme="dark" padding="sm">
              <Badge variant="excellent" theme="dark">0–100%</Badge>
              <h3 className="guide-card-title">Attendance Rate</h3>
              <p className="guide-card-text">
                Measures consistent participation across lectures, labs, and review sessions.
              </p>
            </Card>
            <Card theme="dark" padding="sm">
              <Badge variant="indigo" theme="dark">0–100%</Badge>
              <h3 className="guide-card-title">Previous Score</h3>
              <p className="guide-card-text">
                Prior term percentage representing foundational subject mastery before the next exam.
              </p>
            </Card>
            <Card theme="dark" padding="sm">
              <Badge variant="good" theme="dark">0–100%</Badge>
              <h3 className="guide-card-title">Practice Test</h3>
              <p className="guide-card-text">
                Recent mock quiz score—one of the strongest early signals of upcoming exam readiness.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <BandDivider from="#070b14" to="#ffffff" flip />

      {/* Light Bottom Band: Recent Saved Local History + Privacy */}
      <section className="band band-compact band-white">
        <div className="container">
          <div className="predict-bottom-grid">
            <Card theme="light">
              <h3 className="bottom-card-head">
                <History size={18} color="#4f46e5" aria-hidden="true" />
                Recent Local Demo Runs
              </h3>
              {history.length === 0 ? (
                <p className="bottom-muted">
                  Your recent sample predictions will appear here automatically (saved only in your
                  browser&apos;s localStorage) so you can compare scenarios anytime.
                </p>
              ) : (
                <div className="mini-history-list">
                  {history.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="mini-history-item"
                      onClick={() => navigate('/results', { state: { prediction: item } })}
                    >
                      <div>
                        <strong className="tabular">{item.predictedScore}/100</strong>
                        <span>
                          {item.inputs.studyHours}h/wk · {item.inputs.attendance}% att ·{' '}
                          {item.inputs.practiceTestScore}% mock
                        </span>
                      </div>
                      <Badge variant={item.category.key}>{item.category.label}</Badge>
                    </button>
                  ))}
                </div>
              )}
            </Card>

            <Card theme="light">
              <h3 className="bottom-card-head">
                <ShieldCheck size={18} color="#059669" aria-hidden="true" />
                Privacy-First Frontend Mode
              </h3>
              <p className="bottom-muted">
                All validation and sample predictions run entirely on your device. No account login,
                paid API, or external data upload is required. When the backend is added later, only
                explicitly validated numeric fields will be sent.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
