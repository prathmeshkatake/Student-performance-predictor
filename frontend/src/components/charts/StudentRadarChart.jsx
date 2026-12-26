import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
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

export function StudentRadarChart({ data, theme = 'light' }) {
  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(148,163,184,0.2)' : '#e2e8f0';
  const axisColor = isDark ? '#cbd5e1' : '#475569';

  return (
    <Card theme={theme}>
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title">Academic Balance Radar</h3>
          <p className={`chart-card-sub ${isDark ? 'is-dark' : ''}`}>
            Spot your strongest pillar and quickest growth opportunity at a glance
          </p>
        </div>
      </div>

      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <RadarChart data={data} outerRadius="72%">
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis dataKey="metric" tick={{ fill: axisColor, fontSize: 12, fontWeight: 600 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Tooltip content={<CustomTooltip theme={theme} />} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Radar
              name="Your Input"
              dataKey="student"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.32}
              strokeWidth={2.2}
            />
            <Radar
              name="Cohort Avg"
              dataKey="cohort"
              stroke="#06b6d4"
              fill="#06b6d4"
              fillOpacity={0.14}
              strokeWidth={2}
              strokeDasharray="4 4"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
