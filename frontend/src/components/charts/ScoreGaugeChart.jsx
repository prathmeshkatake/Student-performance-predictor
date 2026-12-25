import React, { useEffect, useState } from 'react';

/**
 * Animated radial SVG score gauge (0–100) with luminous gradient arc.
 */
export function ScoreGaugeChart({ score = 78, category, size = 230 }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const start = animatedScore;
    const target = Math.max(0, Math.min(100, score));
    const duration = 620;
    const startTime = performance.now();
    let frame;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimatedScore(Math.round(start + (target - start) * eased));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2 - 6;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const arcFraction = 0.75; // 270-degree sweep gauge
  const arcLength = circumference * arcFraction;
  const progressLength = arcLength * (Math.max(0, Math.min(100, animatedScore)) / 100);
  const strokeColor = category?.brightColor || '#818cf8';

  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`Sample predicted score ${score} out of 100`}
      >
        <defs>
          <linearGradient id="gaugeArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="55%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor={strokeColor} />
          </linearGradient>
          <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform={`rotate(135 ${center} ${center})`}>
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="rgba(148, 163, 184, 0.18)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
          />
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="url(#gaugeArcGrad)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${progressLength} ${circumference}`}
            strokeLinecap="round"
            filter="url(#gaugeGlow)"
            style={{ transition: 'stroke-dasharray 180ms ease-out' }}
          />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          paddingTop: 6,
        }}
      >
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.09em',
            color: '#94a3b8',
            marginBottom: 4,
          }}
        >
          Sample Score
        </span>
        <span
          className="tabular"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '3.6rem',
            fontWeight: 800,
            lineHeight: 1,
            color: '#ffffff',
          }}
        >
          {animatedScore}
        </span>
        <span style={{ fontSize: '0.86rem', color: '#94a3b8', marginTop: 4 }}>out of 100</span>
      </div>
    </div>
  );
}
