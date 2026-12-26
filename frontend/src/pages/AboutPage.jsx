import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Server,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, Badge } from '../components/ui/Card';
import { PageHeader, BandDivider } from '../components/ui/DemoBanner';
import { ML_PIPELINE_STEPS, PROJECT_ROADMAP } from '../data/aboutContent';
import { Tilt3DCard } from '../components/visuals3d/Tilt3DCard';
import './AboutPage.css';

const PIPELINE_ICONS = [Database, Cpu, Server, LayoutDashboard];

export function AboutPage() {
  return (
    <div className="about-page">
      {/* ================================================================
          BAND 1: LIGHT PURPOSE & TECHNOLOGY STACK
          ================================================================ */}
      <section className="band band-compact band-light pattern-grid-light">
        <div className="container">
          <PageHeader
            eyebrow="About EduPulse"
            title="Empowering Learners Through Transparent Analytics"
            subtitle="EduPulse is a modular Student Performance Predictor web application being built step by step—starting with a crisp, accessible frontend."
            actions={
              <Button to="/predict" iconRight={ArrowRight}>
                Try Demo Predictor
              </Button>
            }
          />

          <div className="grid grid-3 about-mission-grid">
            <Card theme="light" hover>
              <span className="about-icon-pill indigo">
                <Target size={20} aria-hidden="true" />
              </span>
              <h3>Project Purpose</h3>
              <p>
                Help students and educators spot early performance signals using understandable
                inputs like weekly study hours, attendance, previous grades, and practice tests.
              </p>
            </Card>
            <Card theme="light" hover>
              <span className="about-icon-pill cyan">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <h3>Built for Clarity</h3>
              <p>
                Academic forecasts only help when they are easy to read. Every prediction pairs a
                score gauge with tier labels, visual comparisons, and practical study tips.
              </p>
            </Card>
            <Card theme="light" hover>
              <span className="about-icon-pill emerald">
                <FolderGit2 size={20} aria-hidden="true" />
              </span>
              <h3>Modular Architecture</h3>
              <p>
                Organized into dedicated folders—<code>frontend/</code>, <code>backend/</code>,{' '}
                <code>ml-model/</code>, <code>dataset/</code>, and <code>documentation/</code>.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <BandDivider from="#f8fafc" to="#070b14" />

      {/* ================================================================
          BAND 2: DARK ML SYSTEM ARCHITECTURE PIPELINE
          ================================================================ */}
      <section className="band band-dark pattern-grid-dark">
        <div
          className="band-dark-glow"
          style={{ width: 420, height: 420, top: -60, right: -80, background: 'rgba(99,102,241,0.22)' }}
          aria-hidden="true"
        />
        <div className="container">
          <div className="section-head-center">
            <span className="section-eyebrow is-dark">System Architecture</span>
            <h2 className="section-title">
              How the <span className="text-gradient-bright">ML Prediction Pipeline</span> Will Work
            </h2>
            <p className="section-subtitle is-dark">
              Four clean stages take anonymized academic records from raw CSV data to real-time
              interactive visualizations inside this React app.
            </p>
          </div>

          <div className="pipeline-grid">
            {ML_PIPELINE_STEPS.map((stage, idx) => {
              const Icon = PIPELINE_ICONS[idx];
              return (
                <div key={stage.step} className="pipeline-step-wrap">
                  <Tilt3DCard maxTilt={6} style={{ width: '100%' }}>
                    <Card theme="dark" hover className="pipeline-card" style={{ height: '100%' }}>
                      <div className="pipeline-card-top">
                        <span className="pipeline-num tabular">{stage.step}</span>
                        <span className="pipeline-folder">{stage.folder}</span>
                      </div>
                      <div className="pipeline-icon-circle">
                        <Icon size={22} aria-hidden="true" />
                      </div>
                      <h3>{stage.title}</h3>
                      <p>{stage.description}</p>
                      <div className="pipeline-outputs">
                        {stage.outputs.map((out) => (
                          <span key={out} className="pipeline-chip">
                            {out}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </Tilt3DCard>
                  {idx < ML_PIPELINE_STEPS.length - 1 && (
                    <span className="pipeline-arrow" aria-hidden="true">
                      <ArrowRight size={20} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BandDivider from="#070b14" to="#ffffff" flip />

      {/* ================================================================
          BAND 3: LIGHT ROADMAP & DISCLAIMER
          ================================================================ */}
      <section className="band band-compact band-white">
        <div className="container">
          <div className="about-roadmap-header">
            <h2 className="about-section-heading">Development Roadmap</h2>
            <p className="about-section-lead">
              Incremental milestones keeping each part of the Student Performance Predictor clean,
              testable, and well documented.
            </p>
          </div>

          <div className="grid grid-4 roadmap-grid">
            {PROJECT_ROADMAP.map((item) => (
              <Card
                key={item.phase}
                theme="light"
                padding="md"
                className={`roadmap-card ${item.status === 'complete' ? 'is-complete' : ''}`}
              >
                <div className="roadmap-top">
                  <span className="roadmap-phase">{item.phase}</span>
                  <Badge variant={item.status === 'complete' ? 'excellent' : 'slate'}>
                    {item.status === 'complete' ? 'Active' : 'Upcoming'}
                  </Badge>
                </div>
                <h3>{item.title}</h3>
                <ul>
                  {item.items.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* Academic Transparency Disclaimer */}
          <div className="disclaimer-box">
            <span className="disclaimer-icon" aria-hidden="true">
              <ShieldAlert size={22} />
            </span>
            <div>
              <h3>Important Academic &amp; Demo Disclaimer</h3>
              <p>
                This frontend release uses strictly <strong>sample datasets</strong> and a{' '}
                <strong>deterministic demo formula</strong> (<code>src/utils/samplePredictor.js</code>) to
                demonstrate user interface workflows, charts, and validation. Predictions shown here
                should not be used for real academic grading, admissions, or counseling decisions
                until a validated machine learning model is trained, evaluated, and documented.
              </p>
            </div>
            <Button to="/dashboard" variant="secondary" icon={Sparkles}>
              View Dashboard
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
