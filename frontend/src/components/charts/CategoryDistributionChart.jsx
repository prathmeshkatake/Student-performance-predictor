import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Card } from '../ui/Card';

function CustomTooltip({ active, payload, theme }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className={`chart-tooltip ${theme === 'dark' ? 'is-dark' : ''}`}>
      <div className="chart-tooltip-label">{item.payload.category}</div>
      <div className="chart-tooltip-row">
        <span>Sample Students</span>
        <strong className="tabular">{item.value}</strong>
      </div>
    </div>
  );
}

export function CategoryDistributionChart({ data, theme = 'dark' }) {
  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : '#e2e8f0';
  const axisColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <Card theme={theme}>
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title">Performance Tier Distribution</h3>
          <p className={`chart-card-sub ${isDark ? 'is-dark' : ''}`}>
            Sample student count grouped by predicted category
          </p>
        </div>
      </div>

      <div style={{ width: '100%', height: 290 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 10, right: 12, left: -18, bottom: 0 }} barSize={44}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="category" stroke={axisColor} tickLine={false} axisLine={false} fontSize={11.5} />
            <YAxis stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} allowDecimals={false} />
            <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(79,70,229,0.05)' }} />
            <Bar dataKey="count" radius={[10, 10, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.category} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
