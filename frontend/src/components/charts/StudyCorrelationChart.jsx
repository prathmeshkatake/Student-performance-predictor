import React from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Card } from '../ui/Card';

function CustomTooltip({ active, payload, theme }) {
  if (!active || !payload?.length) return null;
  const pt = payload[0].payload;
  return (
    <div className={`chart-tooltip ${theme === 'dark' ? 'is-dark' : ''}`}>
      <div className="chart-tooltip-label">{pt.student}</div>
      <div className="chart-tooltip-row">
        <span>Study Hours / Week</span>
        <strong className="tabular">{pt.studyHours} hrs/wk</strong>
      </div>
      <div className="chart-tooltip-row">
        <span>Sample Score</span>
        <strong className="tabular">{pt.score}%</strong>
      </div>
      <div className="chart-tooltip-row">
        <span>Attendance</span>
        <strong className="tabular">{pt.attendance}%</strong>
      </div>
    </div>
  );
}

export function StudyCorrelationChart({ data, theme = 'dark' }) {
  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : '#e2e8f0';
  const axisColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <Card theme={theme}>
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title">Study Hours / Week vs. Score</h3>
          <p className={`chart-card-sub ${isDark ? 'is-dark' : ''}`}>
            Bubble size reflects attendance rate in sample records
          </p>
        </div>
      </div>

      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <ScatterChart margin={{ top: 10, right: 18, left: -12, bottom: 10 }}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="studyHours"
              name="Study Hours"
              unit="h"
              domain={[0, 42]}
              stroke={axisColor}
              tickLine={false}
              fontSize={12}
            />
            <YAxis
              type="number"
              dataKey="score"
              name="Score"
              unit="%"
              domain={[35, 100]}
              stroke={axisColor}
              tickLine={false}
              fontSize={12}
            />
            <ZAxis type="number" dataKey="attendance" range={[55, 220]} name="Attendance" />
            <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ strokeDasharray: '4 4', stroke: '#818cf8' }} />
            <Scatter name="Sample Students" data={data} fill="#22d3ee" fillOpacity={0.82} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
