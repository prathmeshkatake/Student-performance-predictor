import React from 'react';
import { Link } from 'react-router-dom';
import './ui.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon: Icon,
  iconRight: IconRight,
  className = '',
  ...props
}) {
  const classes = `edu-btn edu-btn-${variant} edu-btn-${size} ${className}`.trim();

  const content = (
    <>
      {Icon && <Icon size={size === 'sm' ? 15 : 18} className="edu-btn-icon" aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && <IconRight size={size === 'sm' ? 15 : 18} className="edu-btn-icon" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
