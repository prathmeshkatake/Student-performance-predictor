import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from './Card';
import './ui.css';

export function StatCard({
  label,
  value,
  delta,
  deltaLabel = 'vs last month',
  positive = true,
  icon: Icon,
  accent = 'indigo',
  theme = 'light',
}) {
  return (
    <Card theme={theme} hover className="edu-stat-card">
      <div className="edu-stat-top">
        <span className={`edu-stat-label ${theme === 'dark' ? 'is-dark' : ''}`}>{label}</span>
        {Icon && (
          <span className={`edu-stat-icon accent-${accent}`}>
            <Icon size={19} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className={`edu-stat-value tabular ${theme === 'dark' ? 'is-dark' : ''}`}>{value}</div>
      {delta && (
        <div className="edu-stat-footer">
          <span className={`edu-stat-delta ${positive ? 'is-up' : 'is-down'}`}>
            {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {delta}
          </span>
          <span className={`edu-stat-note ${theme === 'dark' ? 'is-dark' : ''}`}>{deltaLabel}</span>
        </div>
      )}
    </Card>
  );
}
