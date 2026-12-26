import React from 'react';
import { Card } from '../ui/Card';

export function FactorBreakdownList({ breakdown, synergyBonus = 0, theme = 'light' }) {
  const isDark = theme === 'dark';

  return (
    <Card theme={theme}>
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title">Weighted Score Breakdown</h3>
          <p className={`chart-card-sub ${isDark ? 'is-dark' : ''}`}>
            Illustrative point contribution of each input in the demo formula
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {breakdown.map((item) => {
          const maxPoints = item.weight;
          const pct = maxPoints > 0 ? Math.min(100, (item.points / maxPoints) * 100) : 0;

          return (
            <div key={item.key}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 10,
                  marginBottom: 7,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.label}</span>
                  <span
                    style={{
                      marginLeft: 8,
                      fontSize: '0.78rem',
                      color: isDark ? '#94a3b8' : '#64748b',
                    }}
                  >
                    ({item.rawValue} · weight {item.weight}%)
                  </span>
                </div>
                <span
                  className="tabular"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: isDark ? item.brightColor : item.color,
                  }}
                >
                  +{item.points} pts
                </span>
              </div>

              <div
                style={{
                  height: 10,
                  borderRadius: 999,
                  background: isDark ? 'rgba(148,163,184,0.16)' : '#e2e8f0',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${item.color}, ${item.brightColor})`,
                    transition: 'width 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </div>
            </div>
          );
        })}

        {synergyBonus !== 0 && (
          <div
            style={{
              marginTop: 4,
              padding: '10px 14px',
              borderRadius: 10,
              background: isDark ? 'rgba(99,102,241,0.12)' : '#eef2ff',
              border: `1px solid ${isDark ? 'rgba(129,140,248,0.28)' : '#c7d2fe'}`,
              fontSize: '0.83rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span>
              {synergyBonus > 0
                ? 'Study + Practice consistency bonus (demo rule)'
                : 'Low study + attendance risk adjustment (demo rule)'}
            </span>
            <strong
              className="tabular"
              style={{ color: synergyBonus > 0 ? '#059669' : '#e11d48', whiteSpace: 'nowrap' }}
            >
              {synergyBonus > 0 ? `+${synergyBonus}` : synergyBonus} pts
            </strong>
          </div>
        )}
      </div>
    </Card>
  );
}
