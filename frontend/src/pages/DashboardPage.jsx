import React, { useMemo, useState } from 'react';
import {
  Users,
  Award,
  CalendarCheck,
  AlertTriangle,
  Sparkles,
  Download,
  Search,
  ArrowUpDown,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, Badge } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { DemoBanner, PageHeader, BandDivider } from '../components/ui/DemoBanner';
import { PerformanceTrendChart } from '../components/charts/PerformanceTrendChart';
import { Bar3DChart } from '../components/charts/Bar3DChart';
import { Scatter3DChart } from '../components/charts/Scatter3DChart';
import { useAuth } from '../context/AuthContext';
import {
  COHORT_DATA,
  COHORT_TRACKS,
  ILLUSTRATIVE_WEIGHTS,
  SAMPLE_RECENT_RECORDS,
} from '../data/mockDashboardData';
import './DashboardPage.css';

function getCategoryVariant(label) {
  if (label === 'Excellent') return 'excellent';
  if (label === 'Good') return 'good';
  if (label === 'Average') return 'average';
  return 'support';
}

export function DashboardPage() {
  const [activeTrack, setActiveTrack] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('score_desc');
  const { user } = useAuth();

  const cohort = COHORT_DATA[activeTrack] || COHORT_DATA.all;

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SAMPLE_RECENT_RECORDS.filter((rec) => {
      const matchesTrack =
        activeTrack === 'all' || rec.track.toLowerCase() === cohort.label.toLowerCase();
      const matchesSearch =
        !q ||
        rec.id.toLowerCase().includes(q) ||
        rec.track.toLowerCase().includes(q) ||
        rec.category.toLowerCase().includes(q);
      return matchesTrack && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'score_asc') return a.predictedScore - b.predictedScore;
      if (sortBy === 'hours_desc') return b.studyHours - a.studyHours;
      return b.predictedScore - a.predictedScore;
    });
  }, [activeTrack, cohort.label, searchQuery, sortBy]);

  const handleExportCsv = () => {
    const headers = [
      'StudentID',
      'Track',
      'StudyHoursPerWeek',
      'AttendancePct',
      'PreviousScorePct',
      'PracticeTestPct',
      'SamplePredictedScore',
      'Category',
    ];
    const rows = filteredRecords.map((r) => [
      r.id,
      r.track,
      r.studyHours,
      r.attendance,
      r.previousScore,
      r.practiceTest,
      r.predictedScore,
      r.category,
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `edupulse-sample-cohort-${activeTrack}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-page">
      {/* ================================================================
          BAND 1: LIGHT HEADER, FILTERS & KPI OVERVIEW
          ================================================================ */}
      <section className="band band-compact band-light pattern-grid-light">
        <div className="container">
          <PageHeader
            eyebrow={user ? `Welcome back, ${user.name}` : 'Sample Analytics Dashboard'}
            title="Student Performance Overview"
            subtitle="Explore illustrative academic trends, interactive 3D graphs, and cohort performance tiers."
            actions={
              <Button to="/predict" icon={Sparkles}>
                Run Prediction
              </Button>
            }
          />

          <div className="dash-banner-wrap">
            <DemoBanner />
          </div>

          {/* Interactive Cohort Filter Bar */}
          <div className="dash-filter-bar" role="tablist" aria-label="Filter sample cohort track">
            {COHORT_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={activeTrack === track.id}
                className={`dash-filter-pill ${activeTrack === track.id ? 'is-active' : ''}`}
                onClick={() => setActiveTrack(track.id)}
              >
                {track.label}
              </button>
            ))}
          </div>

          {/* 4 KPI Stat Cards */}
          <div className="grid grid-4">
            <StatCard
              label="Average Score"
              value={`${cohort.stats.avgScore}%`}
              delta={cohort.stats.avgScoreDelta}
              positive
              icon={Award}
              accent="indigo"
            />
            <StatCard
              label="Average Attendance"
              value={`${cohort.stats.avgAttendance}%`}
              delta={cohort.stats.attendanceDelta}
              positive
              icon={CalendarCheck}
              accent="cyan"
            />
            <StatCard
              label="Sample Students"
              value={cohort.stats.totalStudents}
              delta={cohort.stats.studentsDelta}
              deltaLabel="this term"
              positive
              icon={Users}
              accent="emerald"
            />
            <StatCard
              label="Needs Support Tier"
              value={cohort.stats.atRiskCount}
              delta={cohort.stats.atRiskDelta}
              deltaLabel="vs last month"
              positive={false}
              icon={AlertTriangle}
              accent="rose"
            />
          </div>
        </div>
      </section>

      <BandDivider from="#f8fafc" to="#070b14" />

      {/* ================================================================
          BAND 2: DARK INTERACTIVE CHARTS SPOTLIGHT
          ================================================================ */}
      <section className="band band-dark pattern-grid-dark">
        <div className="container">
          <div className="dash-dark-head">
            <div>
              <span className="section-eyebrow is-dark">Visual Analytics Studio</span>
              <h2 className="dash-dark-title">
                Cohort Signals — <span className="text-gradient-bright">{cohort.label}</span>
              </h2>
            </div>
            <Badge variant="cyan" theme="dark">
              Weekly Study Hours Mode
            </Badge>
          </div>

          <div className="grid grid-asymmetric-lg dash-chart-row">
            <PerformanceTrendChart data={cohort.weeklyTrend} theme="dark" />
            <Bar3DChart data={cohort.categoryDistribution} />
          </div>

          <div className="grid grid-asymmetric-rev dash-chart-row">
            {/* Illustrative Feature Influence Card */}
            <Card theme="dark">
              <div className="chart-card-head">
                <div>
                  <h3 className="chart-card-title">Illustrative Predictor Weights</h3>
                  <p className="chart-card-sub is-dark">
                    Sample weights used in the frontend simulator (future ML model will learn these)
                  </p>
                </div>
              </div>

              <div className="weights-list">
                {ILLUSTRATIVE_WEIGHTS.map((w) => (
                  <div key={w.factor} className="weight-row">
                    <div className="weight-row-head">
                      <span>{w.factor}</span>
                      <strong className="tabular" style={{ color: w.color }}>
                        {w.weight}%
                      </strong>
                    </div>
                    <div className="weight-track">
                      <div
                        className="weight-fill"
                        style={{ width: `${w.weight * 2.5}%`, background: w.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="weights-footnote">
                Tip: In the upcoming <code>ml-model/</code> phase, actual feature importances (e.g.
                SHAP or Random Forest gains) will replace these sample values.
              </p>
            </Card>

            <Scatter3DChart data={cohort.scatterData} />
          </div>
        </div>
      </section>

      <BandDivider from="#070b14" to="#ffffff" flip />

      {/* ================================================================
          BAND 3: LIGHT RECENT SAMPLE PREDICTIONS TABLE
          ================================================================ */}
      <section className="band band-compact band-white">
        <div className="container">
          <div className="table-toolbar">
            <div>
              <h2 className="table-title">Recent Sample Predictions</h2>
              <p className="table-sub">
                Showing {filteredRecords.length} sample learner records for {cohort.label}.
              </p>
            </div>

            <div className="table-controls">
              <label className="table-search">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search ID, track, or tier..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search sample student records"
                />
              </label>

              <div className="table-sort-wrap">
                <ArrowUpDown size={14} aria-hidden="true" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort sample records"
                >
                  <option value="score_desc">Score: High → Low</option>
                  <option value="score_asc">Score: Low → High</option>
                  <option value="hours_desc">Study Hours: Most → Least</option>
                </select>
              </div>

              <Button variant="secondary" size="sm" icon={Download} onClick={handleExportCsv}>
                Export CSV
              </Button>
            </div>
          </div>

          <div className="table-card">
            <div className="table-scroll">
              <table className="edu-table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Track</th>
                    <th>Study / Week</th>
                    <th>Attendance</th>
                    <th>Previous</th>
                    <th>Practice</th>
                    <th>Sample Score</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="table-empty">
                        No sample records match your current search or filter.
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => (
                      <tr key={rec.id}>
                        <td className="table-id tabular">{rec.id}</td>
                        <td>{rec.track}</td>
                        <td className="tabular">{rec.studyHours} hrs/wk</td>
                        <td className="tabular">{rec.attendance}%</td>
                        <td className="tabular">{rec.previousScore}%</td>
                        <td className="tabular">{rec.practiceTest}%</td>
                        <td className="table-score tabular">{rec.predictedScore}%</td>
                        <td>
                          <Badge variant={getCategoryVariant(rec.category)}>
                            {rec.category}
                          </Badge>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
