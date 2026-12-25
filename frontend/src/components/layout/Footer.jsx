import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, FlaskConical } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="edu-footer">
      <div className="container">
        <div className="edu-footer-grid">
          <div className="edu-footer-brand">
            <Link to="/" className="edu-footer-logo">
              <span className="edu-brand-mark" aria-hidden="true">
                <TrendingUp size={18} strokeWidth={2.5} />
              </span>
              <span>
                Edu<span className="text-gradient-bright">Pulse</span>
              </span>
            </Link>
            <p className="edu-footer-desc">
              A modern Student Performance Predictor frontend designed to visualize academic
              trends, validate learner inputs, and prepare for future machine learning integration.
            </p>
            <span className="edu-footer-pill">
              <FlaskConical size={13} aria-hidden="true" />
              Frontend Demo Mode — Sample Data Only
            </span>
          </div>

          <div className="edu-footer-col">
            <h4>Pages</h4>
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/predict">Prediction Form</Link>
            <Link to="/results">Prediction Results</Link>
            <Link to="/about">About Project</Link>
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Create Account</Link>
          </div>

          <div className="edu-footer-col">
            <h4>Workspace Roadmap</h4>
            <span className="edu-footer-item is-done">frontend/ — Built with React + Vite</span>
            <span className="edu-footer-item">dataset/ — Planned</span>
            <span className="edu-footer-item">ml-model/ — Planned</span>
            <span className="edu-footer-item">backend/ — Planned</span>
          </div>
        </div>

        <div className="edu-footer-bottom">
          <p>© {new Date().getFullYear()} EduPulse · Student Performance Predictor UI</p>
          <p>Built with React, JavaScript, HTML, CSS, Vite &amp; Recharts · No API keys required.</p>
        </div>
      </div>
    </footer>
  );
}
