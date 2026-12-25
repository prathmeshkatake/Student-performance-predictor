import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Card } from '../ui/Card';

function CustomTooltip({ active, payload, label, theme }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={`chart-tooltip ${theme === 'dark' ? 'is-dark' : ''}`}>
      <div className="chart-tooltip-label">{label}</div>
      {payload.map((entry) => (
        <div className="chart-tooltip-row" key={entry.dataKey}>
          <span>
            <span className="chart-tooltip-dot" style={{ background: entry.color }} />
            {entry.name}
          </span>
          <strong className="tabular">{entry.value}/100</strong>
        </div>
      ))}
    </div>
  );
}

export function FactorComparisonChart({ data, theme = 'light' }) {
  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : '#e2e8f0';
  const axisColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <Card theme={theme}>
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title">Your Profile vs. Sample Cohort Avg</h3>
          <p className={`chart-card-sub ${isDark ? 'is-dark' : ''}`}>
            *Weekly study hours are normalized to a 0–100 scale for fair visual comparison
          </p>
        </div>
      </div>

      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 10, right: 12, left: -18, bottom: 0 }} barGap={6}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="metric" stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} />
            <YAxis domain={[0, 100]} stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} />
            <Tooltip content={<CustomTooltip theme={theme} />} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
            <Bar dataKey="student" name="Your Input" fill="#4f46e5" radius={[8, 8, 0, 0]} maxBarSize={36} />
            <Bar dataKey="cohort" name="Sample Cohort Avg" fill={isDark ? '#22d3ee' : '#06b6d4'} radius={[8, 8, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
