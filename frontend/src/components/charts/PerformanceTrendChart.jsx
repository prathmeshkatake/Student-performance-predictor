import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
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
          <strong className="tabular">{entry.value}%</strong>
        </div>
      ))}
    </div>
  );
}

export function PerformanceTrendChart({ data, theme = 'dark' }) {
  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : '#e2e8f0';
  const axisColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <Card theme={theme}>
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title">8-Week Performance &amp; Attendance Trend</h3>
          <p className={`chart-card-sub ${isDark ? 'is-dark' : ''}`}>
            Weekly sample cohort progression against target benchmark
          </p>
        </div>
      </div>

      <div style={{ width: '100%', height: 290 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#818cf8" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="attAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} />
            <YAxis domain={[60, 100]} stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} unit="%" />
            <Tooltip content={<CustomTooltip theme={theme} />} />
            <Legend wrapperStyle={{ fontSize: 12, color: axisColor, paddingTop: 12 }} />
            <Area
              type="monotone"
              dataKey="attendance"
              name="Attendance"
              stroke="#22d3ee"
              strokeWidth={2.5}
              fill="url(#attAreaGrad)"
              activeDot={{ r: 5 }}
            />
            <Area
              type="monotone"
              dataKey="avgScore"
              name="Avg Score"
              stroke="#818cf8"
              strokeWidth={2.75}
              fill="url(#scoreAreaGrad)"
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
