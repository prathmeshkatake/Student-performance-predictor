import React from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { Card, Badge } from '../ui/Card';
import { runSamplePrediction } from '../../utils/samplePredictor';

/**
 * Live dark glassmorphic preview card shown beside the Prediction Form.
 */
export function PredictionSummaryCard({ values, hasErrors }) {
  const safeValues = {
    studyHours: Number(values.studyHours) || 0,
    attendance: Number(values.attendance) || 0,
    previousScore: Number(values.previousScore) || 0,
    practiceTestScore: Number(values.practiceTestScore) || 0,
  };

  const preview = runSamplePrediction(safeValues);

  return (
    <Card theme="dark" padding="lg" style={{ position: 'sticky', top: 96 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginBottom: 20,
        }}
      >
        <Badge variant="cyan" theme="dark" icon={Eye}>
          Live Demo Preview
        </Badge>
        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Updates as you type</span>
      </div>

      <div style={{ textAlign: 'center', padding: '14px 0 22px' }}>
        <div
          style={{
            fontSize: '0.76rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.09em',
            color: '#94a3b8',
            marginBottom: 8,
          }}
        >
          Estimated Sample Score
        </div>
        <div
          className="tabular text-gradient-bright"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '4.1rem',
            fontWeight: 800,
            lineHeight: 1,
            marginBottom: 12,
          }}
        >
          {hasErrors ? '--' : preview.predictedScore}
          <span style={{ fontSize: '1.6rem', opacity: 0.7 }}>/100</span>
        </div>
        {!hasErrors ? (
          <Badge variant={preview.category.key} theme="dark" icon={Sparkles}>
            {preview.category.label} Tier
          </Badge>
        ) : (
          <Badge variant="support" theme="dark">
            Fix highlighted inputs
          </Badge>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          padding: '16px 0',
          borderTop: '1px solid rgba(148,163,184,0.16)',
          borderBottom: '1px solid rgba(148,163,184,0.16)',
          marginBottom: 16,
        }}
      >
        <MetricMini label="Study / Week" value={`${safeValues.studyHours} hrs`} />
        <MetricMini label="Attendance" value={`${safeValues.attendance}%`} />
        <MetricMini label="Previous Score" value={`${safeValues.previousScore}%`} />
        <MetricMini label="Practice Test" value={`${safeValues.practiceTestScore}%`} />
      </div>

      <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.55 }}>
        This preview runs an illustrative weighted formula directly in your browser. Submit the
        form to open the full visual breakdown, balance radar chart, and What-If simulator.
      </p>
    </Card>
  );
}

function MetricMini({ label, value }) {
  return (
    <div
      style={{
        padding: '10px 12px',
        borderRadius: 10,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(148,163,184,0.12)',
      }}
    >
      <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginBottom: 3 }}>{label}</div>
      <div className="tabular" style={{ fontWeight: 700, fontSize: '0.98rem', color: '#f8fafc' }}>
        {value}
      </div>
    </div>
  );
}
