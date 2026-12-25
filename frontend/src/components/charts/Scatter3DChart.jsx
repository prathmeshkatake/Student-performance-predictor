import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Card } from '../ui/Card';
import '../visuals3d/visuals3d.css';

/**
 * Interactive 3D Rotatable Scatter Plot on high-DPI HTML5 Canvas.
 * Axes: X = Study Hours/Week (0-40), Y = Predicted Score (35-100), Z = Attendance (50-100).
 */
export function Scatter3DChart({ data, title = '3D Performance Cube (Interactive)', height = 340 }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hovered, setHovered] = useState(null);

  const angleRef = useRef({ yaw: -0.62, pitch: 0.42 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const projectedRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    let animId;

    const project = (nx, ny, nz, width, heightPx) => {
      // Center cube at origin [-1..1]
      const x0 = nx * 2 - 1;
      const y0 = ny * 2 - 1;
      const z0 = nz * 2 - 1;

      const { yaw, pitch } = angleRef.current;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // Rotate around Y (yaw)
      const rx = x0 * cosY - z0 * sinY;
      const rz1 = x0 * sinY + z0 * cosY;

      // Rotate around X (pitch)
      const ry = y0 * cosP - rz1 * sinP;
      const rz = y0 * sinP + rz1 * cosP;

      const fov = 4.2;
      const scale = Math.min(width, heightPx) * 0.31 * (fov / (fov - rz));
      return {
        sx: width / 2 + rx * scale,
        sy: heightPx / 2 - ry * scale,
        depth: rz,
        scaleFactor: fov / (fov - rz),
      };
    };

    const draw = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.max(260, rect.width);
      const heightPx = height;

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(heightPx * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(heightPx * dpr);
      }

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, heightPx);

      if (autoRotate && !dragRef.current.active) {
        angleRef.current.yaw += 0.0045;
      }

      // Draw 3D grid floor (y = 0)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const t = i / 4;
        const a = project(t, 0, 0, width, heightPx);
        const b = project(t, 0, 1, width, heightPx);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();

        const c = project(0, 0, t, width, heightPx);
        const d = project(1, 0, t, width, heightPx);
        ctx.beginPath();
        ctx.moveTo(c.sx, c.sy);
        ctx.lineTo(d.sx, d.sy);
        ctx.stroke();
      }

      // Wireframe cube edges
      const corners = [
        [0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1],
        [0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1],
      ].map(([cx, cy, cz]) => project(cx, cy, cz, width, heightPx));

      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];

      ctx.strokeStyle = 'rgba(129, 140, 248, 0.34)';
      ctx.lineWidth = 1.25;
      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(corners[i].sx, corners[i].sy);
        ctx.lineTo(corners[j].sx, corners[j].sy);
        ctx.stroke();
      });

      // Axis labels
      ctx.font = '600 11px Inter, sans-serif';
      const xLbl = project(1.12, 0, 0, width, heightPx);
      const yLbl = project(0, 1.14, 0, width, heightPx);
      const zLbl = project(0, 0, 1.14, width, heightPx);
      ctx.fillStyle = '#22d3ee';
      ctx.fillText('Study hrs/wk →', xLbl.sx - 38, xLbl.sy + 4);
      ctx.fillStyle = '#a78bfa';
      ctx.fillText('Score % ↑', yLbl.sx - 24, yLbl.sy);
      ctx.fillStyle = '#34d399';
      ctx.fillText('Attendance %', zLbl.sx - 32, zLbl.sy + 10);

      // Compute & depth-sort 3D spheres
      const nodes = data.map((item) => {
        const nx = Math.min(1, Math.max(0, item.studyHours / 40));
        const ny = Math.min(1, Math.max(0, (item.score - 35) / 65));
        const nz = Math.min(1, Math.max(0, (item.attendance - 50) / 50));
        const p = project(nx, ny, nz, width, heightPx);
        const floor = project(nx, 0, nz, width, heightPx);
        return { item, p, floor };
      });

      nodes.sort((a, b) => a.p.depth - b.p.depth);
      projectedRef.current = nodes;

      nodes.forEach(({ item, p, floor }) => {
        // Vertical drop stem to floor for crisp 3D depth perception
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(p.sx, p.sy);
        ctx.lineTo(floor.sx, floor.sy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Floor shadow dot
        ctx.fillStyle = 'rgba(34, 211, 238, 0.28)';
        ctx.beginPath();
        ctx.arc(floor.sx, floor.sy, 2.2, 0, Math.PI * 2);
        ctx.fill();

        const radius = (5.5 + (item.score / 100) * 4.2) * p.scaleFactor;
        const hueColor =
          item.score >= 85
            ? ['#34d399', '#059669']
            : item.score >= 70
              ? ['#60a5fa', '#2563eb']
              : item.score >= 50
                ? ['#fbbf24', '#d97706']
                : ['#fb7185', '#e11d48'];

        // Soft glow
        const grad = ctx.createRadialGradient(
          p.sx - radius * 0.3,
          p.sy - radius * 0.3,
          radius * 0.1,
          p.sx,
          p.sy,
          radius * 1.4
        );
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.28, hueColor[0]);
        grad.addColorStop(0.75, hueColor[1]);
        grad.addColorStop(1, 'rgba(7, 11, 20, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius * 1.35, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [data, autoRotate, height]);

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      angleRef.current.yaw += dx * 0.009;
      angleRef.current.pitch = Math.max(-1.1, Math.min(1.1, angleRef.current.pitch + dy * 0.009));
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      setHovered(null);
      return;
    }

    // Hit test front-most sphere
    const list = projectedRef.current;
    let found = null;
    for (let i = list.length - 1; i >= 0; i--) {
      const n = list[i];
      const dist = Math.hypot(mx - n.p.sx, my - n.p.sy);
      if (dist <= 13 * n.p.scaleFactor) {
        found = { item: n.item, x: Math.min(rect.width - 175, Math.max(10, mx + 12)), y: Math.max(10, my - 58) };
        break;
      }
    }
    setHovered(found);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const resetView = () => {
    angleRef.current = { yaw: -0.62, pitch: 0.42 };
  };

  return (
    <Card theme="dark">
      <div className="chart-card-head" style={{ flexWrap: 'wrap' }}>
        <div>
          <h3 className="chart-card-title">{title}</h3>
          <p className="chart-card-sub is-dark">
            Study Hours/Week × Score × Attendance mapped in 3D space (drag to orbit)
          </p>
        </div>

        <div className="chart3d-controls">
          <button
            type="button"
            className={`chart3d-btn ${autoRotate ? 'is-active' : ''}`}
            onClick={() => setAutoRotate((v) => !v)}
          >
            {autoRotate ? <Pause size={13} /> : <Play size={13} />}
            {autoRotate ? 'Orbiting' : 'Orbit'}
          </button>
          <button type="button" className="chart3d-btn" onClick={resetView} aria-label="Reset 3D view">
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
      </div>

      <div ref={wrapRef} className="chart3d-canvas-wrap" style={{ height }}>
        <canvas
          ref={canvasRef}
          className="chart3d-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            dragRef.current.active = false;
            setHovered(null);
          }}
        />
        <span className="chart3d-hint">Drag to rotate 3D cube · Hover any sphere</span>

        {hovered && (
          <div className="chart3d-tooltip" style={{ left: hovered.x, top: hovered.y }}>
            <div style={{ fontWeight: 700, marginBottom: 5, color: '#a5b4fc' }}>
              {hovered.item.student}
            </div>
            <div className="chart-tooltip-row">
              <span>Study / wk</span>
              <strong className="tabular">{hovered.item.studyHours} hrs</strong>
            </div>
            <div className="chart-tooltip-row">
              <span>Score</span>
              <strong className="tabular">{hovered.item.score}%</strong>
            </div>
            <div className="chart-tooltip-row">
              <span>Attendance</span>
              <strong className="tabular">{hovered.item.attendance}%</strong>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
