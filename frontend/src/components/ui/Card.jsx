import React from 'react';
import './ui.css';

export function Card({ children, theme = 'light', padding = 'md', hover = false, className = '', ...props }) {
  const classes = `edu-card edu-card-${theme} edu-card-pad-${padding} ${hover ? 'edu-card-hover' : ''} ${className}`.trim();
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

export function Badge({ children, variant = 'indigo', theme = 'light', icon: Icon, className = '' }) {
  return (
    <span className={`edu-badge edu-badge-${variant} ${theme === 'dark' ? 'is-dark' : ''} ${className}`.trim()}>
      {Icon && <Icon size={13} aria-hidden="true" />}
      {children}
    </span>
  );
}
