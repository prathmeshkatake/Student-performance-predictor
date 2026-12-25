import React from 'react';
import { Lightbulb, Sparkles } from 'lucide-react';
import { Card, Badge } from '../ui/Card';

export function RecommendationsList({ recommendations, theme = 'light' }) {
  const isDark = theme === 'dark';

  return (
    <Card theme={theme}>
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} color={isDark ? '#22d3ee' : '#4f46e5'} aria-hidden="true" />
            Actionable Study Recommendations
          </h3>
          <p className={`chart-card-sub ${isDark ? 'is-dark' : ''}`}>
            Rule-based suggestions tailored to your sample input profile
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {recommendations.map((tip) => (
          <div
            key={tip.title}
            style={{
              display: 'flex',
              gap: 14,
              padding: 16,
              borderRadius: 14,
              background: isDark ? 'rgba(15,23,42,0.58)' : '#f8fafc',
              border: `1px solid ${isDark ? 'rgba(148,163,184,0.16)' : '#e2e8f0'}`,
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                background: isDark ? 'rgba(34,211,238,0.14)' : '#eef2ff',
                color: isDark ? '#22d3ee' : '#4f46e5',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
              aria-hidden="true"
            >
              <Lightbulb size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  flexWrap: 'wrap',
                  marginBottom: 4,
                }}
              >
                <h4 style={{ fontSize: '0.96rem', fontWeight: 700 }}>{tip.title}</h4>
                <Badge variant="indigo" theme={theme}>
                  {tip.impact}
                </Badge>
              </div>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: isDark ? '#cbd5e1' : '#475569',
                  lineHeight: 1.55,
                }}
              >
                {tip.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
