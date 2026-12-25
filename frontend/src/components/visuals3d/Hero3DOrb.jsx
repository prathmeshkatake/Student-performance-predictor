import React from 'react';
import './visuals3d.css';

/**
 * Pure CSS 3D orbiting prism + glowing rings centerpiece (zero WebGL crash risk).
 */
export function Hero3DOrb({ size = 'md', label = 'ML READY' }) {
  return (
    <div className={`orb3d-scene orb3d-${size}`} aria-hidden="true">
      <div className="orb3d-core-glow" />
      <div className="orb3d-ring orb3d-ring-1" />
      <div className="orb3d-ring orb3d-ring-2" />
      <div className="orb3d-ring orb3d-ring-3" />

      <div className="orb3d-cube">
        <div className="orb3d-face face-front">
          <span>AI</span>
        </div>
        <div className="orb3d-face face-back">
          <span>ML</span>
        </div>
        <div className="orb3d-face face-right">
          <span>3D</span>
        </div>
        <div className="orb3d-face face-left">
          <span>88%</span>
        </div>
        <div className="orb3d-face face-top">
          <span>+14</span>
        </div>
        <div className="orb3d-face face-bottom">
          <span>EDU</span>
        </div>
      </div>

      <span className="orb3d-caption">{label}</span>
    </div>
  );
}
