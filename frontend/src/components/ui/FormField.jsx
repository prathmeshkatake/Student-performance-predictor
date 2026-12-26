import React from 'react';
import { AlertCircle } from 'lucide-react';
import './ui.css';

export function FormField({
  id,
  name,
  label,
  unit,
  value,
  onChange,
  onBlur,
  min = 0,
  max = 100,
  step = 1,
  placeholder,
  helper,
  error,
  icon: Icon,
  theme = 'light',
}) {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;
  const numericVal = value === '' ? min : Math.min(max, Math.max(min, Number(value) || 0));
  const percent = ((numericVal - min) / (max - min)) * 100;

  return (
    <div className={`edu-field ${theme === 'dark' ? 'is-dark' : ''} ${error ? 'has-error' : ''}`}>
      <div className="edu-field-head">
        <label htmlFor={id} className="edu-field-label">
          {Icon && <Icon size={16} className="edu-field-label-icon" aria-hidden="true" />}
          <span>{label}</span>
        </label>
        <div className="edu-field-input-wrap">
          <input
            id={id}
            name={name}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(name, e.target.value)}
            onBlur={() => onBlur && onBlur(name)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : helper ? helperId : undefined}
            className="edu-field-number tabular"
          />
          {unit && <span className="edu-field-unit">{unit}</span>}
        </div>
      </div>

      <div className="edu-field-slider-wrap">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={numericVal}
          onChange={(e) => onChange(name, e.target.value)}
          aria-label={`${label} slider`}
          className={`edu-slider ${theme === 'dark' ? 'is-dark' : ''}`}
          style={{
            background:
              theme === 'dark'
                ? `linear-gradient(90deg, #22d3ee 0%, #818cf8 ${percent}%, rgba(148,163,184,0.22) ${percent}%)`
                : `linear-gradient(90deg, #4f46e5 0%, #7c3aed ${percent}%, #e2e8f0 ${percent}%)`,
          }}
        />
        <div className="edu-field-range-labels tabular">
          <span>
            {min}
            {unit === '%' ? '%' : ''}
          </span>
          <span>
            {Math.round((max + min) / 2)}
            {unit === '%' ? '%' : ''}
          </span>
          <span>
            {max}
            {unit === '%' ? '%' : ` ${unit}`}
          </span>
        </div>
      </div>

      {error ? (
        <p id={errorId} className="edu-field-error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : (
        helper && (
          <p id={helperId} className="edu-field-helper">
            {helper}
          </p>
        )
      )}
    </div>
  );
}
