import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from 'recharts';
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Layers,
  LineChart,
  ShieldCheck,
  Sliders,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { BandDivider } from '../components/ui/DemoBanner';
import { Card } from '../components/ui/Card';
import { HERO_SPARKLINE_DATA } from '../data/mockDashboardData';
import { useReveal } from '../utils/useReveal';
import { Tilt3DCard } from '../components/visuals3d/Tilt3DCard';
import { Hero3DOrb } from '../components/visuals3d/Hero3DOrb';
import './HomePage.css';

const FEATURES = [
  {
    icon: BarChart3,
    title: 'Interactive Analytics Dashboard',
    description:
      'Filter sample student tracks, track 8-week progress trends, inspect tier distributions, and study hours-vs-score scatter plots.',
    accent: 'indigo',
  },
  {
    icon: ClipboardCheck,
    title: 'Smart Validated Input Form',
    description:
      'Paired sliders and numeric inputs for weekly study hours (0–60 hrs/wk), attendance, prior grades, and practice tests with instant feedback.',
    accent: 'cyan',
  },
  {
    icon: Sliders,
    title: 'Live What-If Simulator',
    description:
      'Adjust habits right on the results page to watch the glowing score gauge, performance tier, and balance radar respond instantaneously.',
    accent: 'violet',
  },
  {
    icon: BrainCircuit,
    title: 'Ready for Real ML Integration',
    description:
      'Clean service separation means swapping samplePredictor.js for your future backend/ API requires zero UI rewrites.',
    accent: 'emerald',
  },
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    icon: Clock,
    title: 'Enter Weekly Habits',
    desc: 'Share study hours per week, attendance rate, previous academic score, and practice test score—or tap a quick preset.',
  },
  {
    num: '02',
    icon: LineChart,
    title: 'Inspect Visual Breakdown',
    desc: 'See how each metric contributes to the sample score estimate alongside a cohort comparison bar chart and balance radar.',
  },
  {
    num: '03',
    icon: Target,
    title: 'Simulate & Improve',
    desc: 'Follow personalized study tips and experiment with live sliders to discover the fastest path to the next tier.',
  },
];

export function HomePage() {
  const darkReveal = useReveal();
  const lightLowerReveal = useReveal();

  return (
    <div className="home-page">
      {/* ================================================================
          BAND 1: LIGHT HERO SECTION
          ================================================================ */}
      <section className="hero-band pattern-grid-light">
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <FlaskConical size={14} aria-hidden="true" />
              Interactive ML Frontend Preview · Sample Data
            </span>

            <h1 className="hero-title">
              Predict &amp; Elevate{' '}
              <span className="text-gradient">Student Performance</span>{' '}
              with Visual Clarity
            </h1>

            <p className="hero-lead">
              A modern educational analytics workspace built to transform weekly study hours,
              attendance, and assessment scores into clear visual stories—ready to power your
              machine learning pipeline next.
            </p>

            <div className="hero-actions">
              <Button to="/predict" size="lg" iconRight={ArrowRight}>
                Get Started
              </Button>
              <Button to="/dashboard" variant="secondary" size="lg" icon={BarChart3}>
                Explore Dashboard
              </Button>
            </div>

            <div className="hero-trust-row">
              <span><CheckCircle2 size={16} /> 5 Connected Pages</span>
              <span><CheckCircle2 size={16} /> Weekly Study Modeling</span>
              <span><CheckCircle2 size={16} /> Zero API Keys</span>
            </div>
          </div>

          {/* Interactive Hero Preview Visual */}
          <div className="hero-visual" aria-label="Illustrative dashboard preview card">
            <div className="hero-floating-chip chip-top">
              <span className="chip-dot emerald" />
              <div>
                <strong>+14.2 pts</strong>
                <small>7-week sample lift</small>
              </div>
            </div>

            <Tilt3DCard maxTilt={8}>
              <div className="hero-preview-card">
              <div className="preview-header">
                <div>
                  <span className="preview-kicker">Sample Cohort Trajectory</span>
                  <h3 className="preview-heading tabular">88% Projected Avg</h3>
                </div>
                <span className="preview-badge">Excellent Tier</span>
              </div>

              <div className="preview-chart-wrap">
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={HERO_SPARKLINE_DATA} margin={{ top: 8, right: 6, left: 6, bottom: 0 }}>
                    <defs>
                      <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.42} />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="label"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: '#0f172a',
                        border: '1px solid rgba(148,163,184,0.2)',
                        borderRadius: 10,
                        color: '#f8fafc',
                        fontSize: 12,
                      }}
                      formatter={(val) => [`${val}%`, 'Sample Score']}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#4f46e5"
                      strokeWidth={3}
                      fill="url(#heroGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="preview-metrics">
                <div className="preview-metric">
                  <span>Study / Week</span>
                  <strong className="tabular">24 hrs</strong>
                </div>
                <div className="preview-metric">
                  <span>Attendance</span>
                  <strong className="tabular">92%</strong>
                </div>
                <div className="preview-metric">
                  <span>Practice Avg</span>
                  <strong className="tabular">86%</strong>
                </div>
              </div>
            </div>
            </Tilt3DCard>

            <div className="hero-floating-chip chip-bottom">
              <Sparkles size={16} color="#4f46e5" aria-hidden="true" />
              <div>
                <strong>Demo Formula Live</strong>
                <small>Try What-If Sliders</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smooth wave divider: Light -> Dark */}
      <BandDivider from="#f8fafc" to="#070b14" />

      {/* ================================================================
          BAND 2: DARK MIDDLE SHOWCASE (HIGH-CONTRAST GLASSMORPHIC BAND)
          ================================================================ */}
      <section className="band band-dark pattern-grid-dark">
        <div
          className="band-dark-glow"
          style={{ width: 420, height: 420, top: -80, right: -60, background: 'rgba(99,102,241,0.22)' }}
          aria-hidden="true"
        />
        <div
          className="band-dark-glow"
          style={{ width: 360, height: 360, bottom: -100, left: -80, background: 'rgba(6,182,212,0.18)' }}
          aria-hidden="true"
        />

        <div
          ref={darkReveal.ref}
          className={`container reveal ${darkReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="section-head-center">
            <span className="section-eyebrow is-dark">
              <Layers size={13} aria-hidden="true" />
              Platform Highlights
            </span>
            <h2 className="section-title">
              Built like an <span className="text-gradient-bright">Intelligent Analytics Studio</span>
            </h2>
            <p className="section-subtitle is-dark">
              Designed with responsive charts, clear demo labeling, and an interactive dark-mode
              insights spotlight so educators and students can read data effortlessly.
            </p>
          </div>

          <div className="grid grid-4 features-dark-grid">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <Tilt3DCard key={feat.title} maxTilt={7}>
                  <Card theme="dark" hover className="feature-dark-card" style={{ height: '100%' }}>
                    <div className={`feature-icon-box icon-${feat.accent}`}>
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3>{feat.title}</h3>
                    <p>{feat.description}</p>
                  </Card>
                </Tilt3DCard>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 32,
              flexWrap: 'wrap',
              marginTop: 40,
              padding: '28px 34px',
              borderRadius: 'var(--radius-xl)',
              background: 'rgba(15, 23, 42, 0.58)',
              border: '1px solid rgba(129, 140, 248, 0.25)',
            }}
          >
            <div style={{ flex: 1, minWidth: 260 }}>
              <span className="section-eyebrow is-dark">Interactive 3D Layer</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginBottom: 8 }}>
                Explore Academic Signals in <span className="text-gradient-bright">True 3D Space</span>
              </h3>
              <p style={{ color: '#cbd5e1', maxWidth: 520, marginBottom: 18 }}>
                Inspect our rotatable 3D performance cube (Study Hours/Week × Score × Attendance)
                and extruded isometric 3D bar charts inside the Dashboard.
              </p>
              <Button to="/dashboard" iconRight={ArrowRight}>
                Open 3D Dashboard
              </Button>
            </div>
            <Hero3DOrb size="sm" label="3D ANALYTICS" />
          </div>

          {/* Dark Highlight Metrics Strip */}
          <div className="dark-metrics-strip">
            <div className="dark-metric-item">
              <Users size={20} color="#22d3ee" aria-hidden="true" />
              <div>
                <strong className="tabular">248</strong>
                <span>Sample student profiles</span>
              </div>
            </div>
            <div className="dark-metric-item">
              <BarChart3 size={20} color="#818cf8" aria-hidden="true" />
              <div>
                <strong className="tabular">6+</strong>
                <span>Interactive Recharts visuals</span>
              </div>
            </div>
            <div className="dark-metric-item">
              <Clock size={20} color="#a78bfa" aria-hidden="true" />
              <div>
                <strong className="tabular">0–60h</strong>
                <span>Weekly study hour tracking</span>
              </div>
            </div>
            <div className="dark-metric-item">
              <ShieldCheck size={20} color="#34d399" aria-hidden="true" />
              <div>
                <strong className="tabular">100%</strong>
                <span>Client-side demo privacy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smooth wave divider: Dark -> Light */}
      <BandDivider from="#070b14" to="#ffffff" flip />

      {/* ================================================================
          BAND 3: LIGHT LOWER SECTION (HOW IT WORKS + CTA)
          ================================================================ */}
      <section className="band band-white">
        <div
          ref={lightLowerReveal.ref}
          className={`container reveal ${lightLowerReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="section-head-center">
            <span className="section-eyebrow is-light">Simple 3-Step Workflow</span>
            <h2 className="section-title">From Weekly Inputs to Actionable Insights</h2>
            <p className="section-subtitle is-light">
              Test the complete student prediction journey right now with transparent sample data.
            </p>
          </div>

          <div className="grid grid-3 workflow-grid">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.num} theme="light" hover className="workflow-card">
                  <div className="workflow-top">
                    <span className="workflow-num tabular">{item.num}</span>
                    <span className="workflow-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Card>
              );
            })}
          </div>

          {/* Bottom Gradient CTA Banner */}
          <div className="home-cta-banner">
            <div className="home-cta-glow" aria-hidden="true" />
            <div className="home-cta-copy">
              <span className="home-cta-tag">
                <Sparkles size={14} aria-hidden="true" /> Ready to explore?
              </span>
              <h2>Run your first sample student prediction in seconds</h2>
              <p>
                Enter weekly study hours, attendance, and past scores—or jump directly into the
                interactive cohort dashboard.
              </p>
            </div>
            <div className="home-cta-buttons">
              <Button to="/predict" size="lg" iconRight={ArrowRight}>
                Get Started
              </Button>
              <Button to="/about" variant="secondary-dark" size="lg">
                How ML Works
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
