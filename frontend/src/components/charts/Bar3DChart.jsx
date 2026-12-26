import React, { useState } from 'react';
import { Card } from '../ui/Card';
import '../visuals3d/visuals3d.css';

const SHADES = {
  '#fb7185': { top: '#fda4af', right: '#be123c', front: '#f43f5e' },
  '#fbbf24': { top: '#fde68a', right: '#b45309', front: '#f59e0b' },
  '#60a5fa': { top: '#93c5fd', right: '#1d4ed8', front: '#3b82f6' },
  '#34d399': { top: '#6ee7b7', right: '#047857', front: '#10b981' },
};

/**
 * Interactive 3D Isometric Extruded Bar Chart (Crisp Vector SVG, zero WebGL overhead).
 */
export function Bar3DChart({
  data,
  title = '3D Tier Distribution',
  subtitle = 'Extruded isometric columns showing sample students per tier',
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const maxVal = Math.max(10, ...data.map((d) => d.count));

  const viewW = 480;
  const viewH = 290;
  const baseY = 228;
  const maxBarH = 152;
  const barW = 54;
  const depthX = 24;
  const depthY = 18;
  const gap = 36;
  const startX = 68;

  return (
    <Card theme="dark">
      <div className="chart-card-head">
        <div>
          <h3 className="chart-card-title">{title}</h3>
          <p className="chart-card-sub is-dark">{subtitle}</p>
        </div>
      </div>

      <div style={{ width: '100%', overflow: 'hidden' }}>
        <svg
          viewBox={`0 0 ${viewW} ${viewH}`}
          style={{ width: '100%', height: 280, display: 'block' }}
          role="img"
          aria-label="3D extruded bar chart of performance tier distribution"
        >
          <defs>
            <linearGradient id="floor3dGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(99,102,241,0.18)" />
              <stop offset="100%" stopColor="rgba(6,182,212,0.08)" />
            </linearGradient>
          </defs>

          {/* Isometric floor slab */}
          <polygon
            points={`36,${baseY + 8} ${viewW - 44},${baseY + 8} ${viewW - 14},${baseY - depthY + 4} 66,${baseY - depthY + 4}`}
            fill="url(#floor3dGrad)"
            stroke="rgba(148,163,184,0.22)"
          />

          {/* Horizontal reference gridlines */}
          {[0.25, 0.5, 0.75, 1].map((t) => {
            const y = baseY - t * maxBarH;
            return (
              <line
                key={t}
                x1="44"
                y1={y - depthY * 0.5}
                x2={viewW - 22}
                y2={y - depthY * 0.5}
                stroke="rgba(148,163,184,0.12)"
                strokeDasharray="4 4"
              />
            );
          })}

          {data.map((entry, idx) => {
            const isHovered = hoveredIdx === idx;
            const h = Math.max(16, (entry.count / maxVal) * maxBarH) + (isHovered ? 8 : 0);
            const x = startX + idx * (barW + gap);
            const y = baseY - h;
            const shade = SHADES[entry.fill] || { top: '#a5b4fc', right: '#3730a3', front: '#6366f1' };

            return (
              <g
                key={entry.category}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  cursor: 'pointer',
                  filter: isHovered ? `drop-shadow(0 0 14px ${shade.front})` : 'none',
                  transition: 'filter 200ms ease',
                }}
              >
                {/* Ground shadow */}
                <polygon
                  points={`${x},${baseY + 6} ${x + barW},${baseY + 6} ${x + barW + depthX},${baseY - depthY + 6} ${x + depthX},${baseY - depthY + 6}`}
                  fill="rgba(0,0,0,0.42)"
                />

                {/* Right extruded side face */}
                <polygon
                  points={`${x + barW},${y} ${x + barW + depthX},${y - depthY} ${x + barW + depthX},${baseY - depthY} ${x + barW},${baseY}`}
                  fill={shade.right}
                  style={{ transition: 'all 260ms cubic-bezier(0.22,1,0.36,1)' }}
                />

                {/* Front face */}
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  fill={shade.front}
                  fillOpacity="0.92"
                  style={{ transition: 'all 260ms cubic-bezier(0.22,1,0.36,1)' }}
                />

                {/* Top cap face */}
                <polygon
                  points={`${x},${y} ${x + depthX},${y - depthY} ${x + barW + depthX},${y - depthY} ${x + barW},${y}`}
                  fill={shade.top}
                  style={{ transition: 'all 260ms cubic-bezier(0.22,1,0.36,1)' }}
                />

                {/* Floating count badge */}
                <text
                  x={x + barW / 2 + depthX * 0.45}
                  y={y - depthY - 8}
                  textAnchor="middle"
                  fill={isHovered ? '#ffffff' : '#e2e8f0'}
                  fontSize={isHovered ? '15' : '13'}
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {entry.count}
                </text>

                {/* Category label */}
                <text
                  x={x + barW / 2}
                  y={baseY + 30}
                  textAnchor="middle"
                  fill={isHovered ? '#ffffff' : '#94a3b8'}
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {entry.category}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Card>
  );
}
