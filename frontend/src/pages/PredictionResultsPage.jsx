import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Check,
  Copy,
  Cpu,
  Download,
  FlaskConical,
  HeartHandshake,
  History,
  Sliders,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, Badge } from '../components/ui/Card';
import { DemoBanner, BandDivider } from '../components/ui/DemoBanner';
import { ScoreGaugeChart } from '../components/charts/ScoreGaugeChart';
import { FactorComparisonChart } from '../components/charts/FactorComparisonChart';
import { StudentRadarChart } from '../components/charts/StudentRadarChart';
import { FactorBreakdownList } from '../components/prediction/FactorBreakdownList';
import { RecommendationsList } from '../components/prediction/RecommendationsList';
import { Tilt3DCard } from '../components/visuals3d/Tilt3DCard';
import {
  DEFAULT_DEMO_INPUT,
  runSamplePrediction,
  loadLatestPrediction,
  loadPredictionHistory,
  clearPredictionHistory,
} from '../utils/samplePredictor';
import { predictWithApi } from '../services/api';
import './PredictionResultsPage.css';

export function PredictionResultsPage() {
  const location = useLocation();

  const initialSeed = useMemo(() => {
    if (location.state?.prediction) {
      return { data: location.state.prediction, isDefaultSample: false };
    }
    const cached = loadLatestPrediction();
    if (cached) {
      return { data: cached, isDefaultSample: false };
    }
    return { data: runSamplePrediction(DEFAULT_DEMO_INPUT, { id: 'EXAMPLE' }), isDefaultSample: true };
  }, [location.state]);

  const [inputs, setInputs] = useState(initialSeed.data.inputs);
  const [result, setResult] = useState(initialSeed.data);
  const [metaId, setMetaId] = useState(initialSeed.data.id);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState(() => loadPredictionHistory());
  const [isModified, setIsModified] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const whatIfTimerRef = useRef(null);

  useEffect(() => {
    setInputs(initialSeed.data.inputs);
    setResult(initialSeed.data);
    setMetaId(initialSeed.data.id);
    setIsModified(false);
    setHistory(loadPredictionHistory());
  }, [initialSeed]);

  useEffect(() => {
    return () => {
      if (whatIfTimerRef.current) clearTimeout(whatIfTimerRef.current);
    };
  }, []);

  const handleSlider = (key, value) => {
    const nextInputs = { ...inputs, [key]: Number(value) };
    setInputs(nextInputs);
    setIsModified(true);

    if (whatIfTimerRef.current) clearTimeout(whatIfTimerRef.current);

    if (!result.isSampleDemo) {
      setIsUpdating(true);
      whatIfTimerRef.current = setTimeout(async () => {
        const res = await predictWithApi(nextInputs);
        if (res.ok) {
          setResult({ ...res.data, id: metaId });
        } else {
          setResult(runSamplePrediction(nextInputs, { id: metaId }));
        }
        setIsUpdating(false);
      }, 220);
    } else {
      setResult(runSamplePrediction(nextInputs, { id: metaId }));
    }
  };

  const handleCopyReport = async () => {
    const modeLabel = result.isSampleDemo ? 'DEMO MODE' : `LIVE ML (${result.modelVersion})`;
    const text = [
      `EduPulse Prediction (${result.id}) — ${modeLabel}`,
      `Predicted Score: ${result.predictedScore}/100 (Range ${result.range.min}–${result.range.max})`,
      `Category: ${result.category.label}`,
      `Inputs: ${result.inputs.studyHours} hrs/wk | ${result.inputs.attendance}% attendance | ${result.inputs.previousScore}% previous | ${result.inputs.practiceTestScore}% practice`,
      result.encouragement ? `Encouragement: ${result.encouragement}` : '',
      result.fact ? result.fact : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `edupulse-sample-result-${result.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearHistory = () => {
    clearPredictionHistory();
    setHistory([]);
  };

  const loadHistoryItem = (item) => {
    setInputs(item.inputs);
    setResult(item);
    setMetaId(item.id);
    setIsModified(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="results-page">
      {/* ================================================================
          BAND 1: LIGHT CONTEXT HEADER & DEMO DISCLOSURE
          ================================================================ */}
      <section className="band band-compact band-light">
        <div className="container">
          <div className="results-top-bar">
            <div>
              <span className="section-eyebrow is-light">
                {result.isSampleDemo ? (
                  <FlaskConical size={13} aria-hidden="true" />
                ) : (
                  <Cpu size={13} aria-hidden="true" />
                )}
                {result.isSampleDemo ? 'Sample Demo Result' : `Live ML Prediction · ${result.modelVersion}`} · {result.id}
              </span>
              <h1 className="results-page-title">Performance Forecast &amp; Insights</h1>
              <p className="results-page-sub">
                {initialSeed.isDefaultSample
                  ? 'Showing a default sample learner profile. Customize your own inputs anytime on the Prediction Form.'
                  : result.isSampleDemo
                    ? 'Explore your simulated demo score, encouragement, learning fact, and visual explanation below.'
                    : 'Predicted live by your trained scikit-learn Linear Regression model on FastAPI.'}
              </p>
            </div>

            <div className="results-actions">
              <Button to="/predict" variant="secondary" size="sm" icon={ArrowLeft}>
                New Prediction
              </Button>
              <Button variant="secondary" size="sm" icon={copied ? Check : Copy} onClick={handleCopyReport}>
                {copied ? 'Copied!' : 'Copy Summary'}
              </Button>
              <Button variant="secondary" size="sm" icon={Download} onClick={handleDownloadJson}>
                JSON
              </Button>
            </div>
          </div>

          {result.isSampleDemo ? (
            <DemoBanner
              compact
              title="Demo Fallback Mode"
              message="Start FastAPI on port 8000 to switch to live trained ML predictions."
            />
          ) : (
            <DemoBanner
              compact
              title={`Live ML Model Active (${result.modelVersion})`}
              message="Trained on synthetic StudentPerformanceFactors data for learning and encouragement—not for official grading."
            />
          )}

          {result.warnings?.length > 0 && (
            <div className="results-warnings-box" role="note">
              <AlertTriangle size={17} aria-hidden="true" />
              <div>
                <strong>Model Notes:</strong>
                <ul>
                  {result.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      <BandDivider from="#f8fafc" to="#070b14" />

      {/* ================================================================
          BAND 2: DARK SPOTLIGHT GAUGE + LIVE WHAT-IF SIMULATOR
          ================================================================ */}
      <section className="band band-dark pattern-grid-dark">
        <div
          className="band-dark-glow"
          style={{ width: 420, height: 420, top: -60, left: -100, background: 'rgba(124,58,237,0.22)' }}
          aria-hidden="true"
        />
        <div
          className="band-dark-glow"
          style={{ width: 380, height: 380, bottom: -100, right: -80, background: 'rgba(6,182,212,0.18)' }}
          aria-hidden="true"
        />

        <div className="container">
          <div className="results-hero-grid">
            {/* Left: Glowing Radial Gauge + Category Summary (3D tilt) */}
            <Tilt3DCard maxTilt={6}>
              <Card theme="dark" padding="lg" className="results-gauge-card" style={{ height: '100%' }}>
                <div className="gauge-top-badges">
                  <Badge variant={result.category.key} theme="dark" icon={Sparkles}>
                    {result.category.label}
                  </Badge>
                  {isModified && (
                    <Badge variant="cyan" theme="dark">
                      What-If Active
                    </Badge>
                  )}
                </div>

                <ScoreGaugeChart score={result.predictedScore} category={result.category} />

                <div className="gauge-range-pill tabular">
                  {result.isSampleDemo ? 'Illustrative demo band' : '90% model error band'}:{' '}
                  <strong>{result.range.min} – {result.range.max}</strong> / 100
                  {isUpdating ? ' · updating…' : ''}
                </div>

                <p className="gauge-desc">{result.category.description}</p>
              </Card>
            </Tilt3DCard>

            {/* Right: Interactive What-If Simulator */}
            <Card theme="dark" padding="lg">
              <div className="whatif-head">
                <div>
                  <h2 className="whatif-title">
                    <Sliders size={19} color="#22d3ee" aria-hidden="true" />
                    Interactive &ldquo;What-If&rdquo; Simulator
                  </h2>
                  <p className="whatif-sub">
                    Drag any slider to test how improving a habit shifts the sample prediction live.
                  </p>
                </div>
                {isModified && (
                  <button
                    type="button"
                    className="whatif-reset-btn"
                    onClick={() => {
                      setInputs(initialSeed.data.inputs);
                      setResult(initialSeed.data);
                      setIsModified(false);
                    }}
                  >
                    Revert
                  </button>
                )}
              </div>

              <div className="whatif-sliders">
                <WhatIfSlider
                  label="Study Hours per Week"
                  value={inputs.studyHours}
                  min={0}
                  max={60}
                  step={0.5}
                  unit=" hrs/wk"
                  onChange={(v) => handleSlider('studyHours', v)}
                />
                <WhatIfSlider
                  label="Attendance Rate"
                  value={inputs.attendance}
                  min={0}
                  max={100}
                  step={1}
                  unit="%"
                  onChange={(v) => handleSlider('attendance', v)}
                />
                <WhatIfSlider
                  label="Previous Academic Score"
                  value={inputs.previousScore}
                  min={0}
                  max={100}
                  step={1}
                  unit="%"
                  onChange={(v) => handleSlider('previousScore', v)}
                />
                <WhatIfSlider
                  label="Practice Test Score"
                  value={inputs.practiceTestScore}
                  min={0}
                  max={100}
                  step={1}
                  unit="%"
                  onChange={(v) => handleSlider('practiceTestScore', v)}
                />
              </div>

              <div className="whatif-mini-summary">
                <div>
                  <span>Baseline Cohort Avg</span>
                  <strong className="tabular">78 / 100</strong>
                </div>
                <div>
                  <span>Delta vs. Cohort</span>
                  <strong
                    className="tabular"
                    style={{ color: result.predictedScore >= 78 ? '#34d399' : '#fbbf24' }}
                  >
                    {result.predictedScore >= 78 ? '+' : ''}
                    {result.predictedScore - 78} pts
                  </strong>
                </div>
                <div>
                  <span>Weekly Pace</span>
                  <strong className="tabular">{inputs.studyHours} hrs/wk</strong>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <BandDivider from="#070b14" to="#f8fafc" flip />

      {/* ================================================================
          BAND 3: LIGHT VISUAL EXPLANATIONS, RECOMMENDATIONS & HISTORY
          ================================================================ */}
      <section className="band band-compact band-light">
        <div className="container">
          <div className="grid grid-2 results-visual-row">
            {result.encouragement && (
              <div className="results-callout is-encouragement">
                <span className="callout-icon" aria-hidden="true">
                  <HeartHandshake size={22} />
                </span>
                <div>
                  <h3>Keep Going!</h3>
                  <p>{result.encouragement}</p>
                </div>
              </div>
            )}

            {result.fact && (
              <div className="results-callout is-fact">
                <span className="callout-icon" aria-hidden="true">
                  <BookOpen size={22} />
                </span>
                <div>
                  <h3>Did You Know?</h3>
                  <p>{result.fact}</p>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-2 results-visual-row">
            <FactorBreakdownList
              breakdown={result.breakdown}
              synergyBonus={result.synergyBonus}
              theme="light"
            />
            <StudentRadarChart data={result.comparison} theme="light" />
          </div>

          <div className="grid grid-asymmetric-lg results-visual-row">
            <FactorComparisonChart data={result.comparison} theme="light" />
            <RecommendationsList recommendations={result.recommendations} theme="light" />
          </div>

          {/* Saved History Drawer Card */}
          <Card theme="light" className="results-history-card">
            <div className="results-history-head">
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.08rem' }}>
                  <History size={18} color="#4f46e5" aria-hidden="true" />
                  Saved Local Prediction History
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-light-muted)' }}>
                  Stored only inside your browser&apos;s localStorage. Click any run to reload it.
                </p>
              </div>
              {history.length > 0 && (
                <Button variant="ghost" size="sm" icon={Trash2} onClick={handleClearHistory}>
                  Clear History
                </Button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="results-history-empty">
                No saved runs yet. Submit the <Link to="/predict">Prediction Form</Link> to save and
                compare multiple scenarios side by side.
              </p>
            ) : (
              <div className="history-chip-grid">
                {history.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`history-chip ${item.id === metaId && !isModified ? 'is-active' : ''}`}
                    onClick={() => loadHistoryItem(item)}
                  >
                    <div className="history-chip-top">
                      <span className="history-chip-id tabular">{item.id}</span>
                      <Badge variant={item.category.key}>{item.category.label}</Badge>
                    </div>
                    <div className="history-chip-score tabular">{item.predictedScore}/100</div>
                    <div className="history-chip-meta tabular">
                      {item.inputs.studyHours}h/wk · {item.inputs.attendance}% att ·{' '}
                      {item.inputs.practiceTestScore}% mock
                    </div>
                  </button>
                ))}
              </div>
            )}
          </Card>

          <div className="results-footer-cta">
            <Button to="/predict" size="lg" icon={Sparkles}>
              Try Another Prediction
            </Button>
            <Button to="/dashboard" variant="secondary" size="lg" icon={BarChart3}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function WhatIfSlider({ label, value, min, max, step, unit, onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="whatif-row">
      <div className="whatif-row-head">
        <span>{label}</span>
        <strong className="tabular">
          {value}
          {unit}
        </strong>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`What-if ${label}`}
        className="edu-slider is-dark"
        style={{
          background: `linear-gradient(90deg, #22d3ee 0%, #818cf8 ${pct}%, rgba(148,163,184,0.22) ${pct}%)`,
        }}
      />
    </div>
  );
}
