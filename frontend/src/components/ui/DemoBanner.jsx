import React from 'react';
import { FlaskConical } from 'lucide-react';
import './ui.css';

export function DemoBanner({
  theme = 'light',
  title = 'Sample Data & Demo Mode',
  message = 'All metrics and predictions shown here use illustrative sample data while the backend API and ML model are not yet connected.',
  compact = false,
}) {
  return (
    <div
      className={`edu-demo-banner ${theme === 'dark' ? 'is-dark' : ''} ${compact ? 'is-compact' : ''}`}
      role="status"
    >
      <span className="edu-demo-icon" aria-hidden="true">
        <FlaskConical size={compact ? 15 : 18} />
      </span>
      <p className="edu-demo-text">
        <strong>{title}:</strong> {message}
      </p>
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle, actions, theme = 'light' }) {
  return (
    <div className={`edu-page-header ${theme === 'dark' ? 'is-dark' : ''}`}>
      <div className="edu-page-header-copy">
        {eyebrow && (
          <span className={`section-eyebrow ${theme === 'dark' ? 'is-dark' : 'is-light'}`}>
            {eyebrow}
          </span>
        )}
        <h1 className="edu-page-title">{title}</h1>
        {subtitle && <p className="edu-page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="edu-page-actions">{actions}</div>}
    </div>
  );
}

export function BandDivider({ from = '#f8fafc', to = '#070b14', flip = false }) {
  return (
    <div
      className="band-divider"
      style={{ backgroundColor: from, transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path
          d="M0,18 C240,62 480,0 720,30 C960,60 1200,4 1440,34 L1440,60 L0,60 Z"
          fill={to}
        />
      </svg>
    </div>
  );
}
