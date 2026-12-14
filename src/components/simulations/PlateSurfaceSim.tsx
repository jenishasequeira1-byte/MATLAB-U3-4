import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathBlock } from '../MathBlock';

function colorRamp(t: number): string {
  // Smooth MATLAB Parula-like ramp: deep blue -> azure -> teal -> gold
  const clamped = Math.max(0, Math.min(1, t));
  let r = 0;
  let g = 0;
  let b = 0;
  if (clamped < 0.35) {
    const u = clamped / 0.35;
    r = Math.round(45 - 15 * u);
    g = Math.round(42 + 95 * u);
    b = Math.round(168 + 52 * u);
  } else if (clamped < 0.7) {
    const u = (clamped - 0.35) / 0.35;
    r = Math.round(30 + 70 * u);
    g = Math.round(137 + 60 * u);
    b = Math.round(220 - 80 * u);
  } else {
    const u = (clamped - 0.7) / 0.3;
    r = Math.round(100 + 148 * u);
    g = Math.round(197 + 30 * u);
    b = Math.round(140 - 110 * u);
  }
  return `rgb(${r}, ${g}, ${b})`;
}

export const PlateSurfaceSim: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [c1, setC1] = useState(2);
  const [c2, setC2] = useState(1);
  const [yawDeg, setYawDeg] = useState(38);
  const [pitchDeg, setPitchDeg] = useState(30);

  const zMax = c1 * Math.exp(2 + 4) + c2 * Math.exp(2 + 6);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = 640;
    const height = 400;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    const n = 20;
    const minVal = -2;
    const maxVal = 2;
    const step = (maxVal - minVal) / n;

    const yaw = (yawDeg * Math.PI) / 180;
    const pitch = (pitchDeg * Math.PI) / 180;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const safeMaxZ = Math.max(100, zMax);

    const project = (x: number, y: number, z: number) => {
      // Normalize x, y to [-1, 1], z to [0, 1.35]
      const nx = x / 2;
      const ny = y / 2;
      const nz = (z / safeMaxZ) * 1.35;

      const x1 = nx * cosY - ny * sinY;
      const y1 = nx * sinY + ny * cosY;
      const z2 = nz * cosP - y1 * sinP;
      const y2 = nz * sinP + y1 * cosP;

      const scale = 128;
      return {
        sx: width * 0.48 + x1 * scale,
        sy: height * 0.72 - z2 * scale,
        depth: y2,
      };
    };

    // Draw subtle base axes frame
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    const corners = [
      project(-2, -2, 0),
      project(2, -2, 0),
      project(2, 2, 0),
      project(-2, 2, 0),
    ];
    ctx.beginPath();
    ctx.moveTo(corners[0].sx, corners[0].sy);
    for (let i = 1; i < 4; i++) ctx.lineTo(corners[i].sx, corners[i].sy);
    ctx.closePath();
    ctx.stroke();

    // Build quads for painter's algorithm
    interface Quad {
      pts: { sx: number; sy: number }[];
      avgZ: number;
      depth: number;
    }
    const quads: Quad[] = [];

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x0 = minVal + i * step;
        const x1 = x0 + step;
        const y0 = minVal + j * step;
        const y1 = y0 + step;

        const z00 = c1 * Math.exp(y0 + 2 * x0) + c2 * Math.exp(y0 + 3 * x0);
        const z10 = c1 * Math.exp(y0 + 2 * x1) + c2 * Math.exp(y0 + 3 * x1);
        const z11 = c1 * Math.exp(y1 + 2 * x1) + c2 * Math.exp(y1 + 3 * x1);
        const z01 = c1 * Math.exp(y1 + 2 * x0) + c2 * Math.exp(y1 + 3 * x0);

        const p00 = project(x0, y0, z00);
        const p10 = project(x1, y0, z10);
        const p11 = project(x1, y1, z11);
        const p01 = project(x0, y1, z01);

        quads.push({
          pts: [p00, p10, p11, p01],
          avgZ: (z00 + z10 + z11 + z01) / 4,
          depth: (p00.depth + p10.depth + p11.depth + p01.depth) / 4,
        });
      }
    }

    quads.sort((a, b) => a.depth - b.depth);

    for (const q of quads) {
      ctx.beginPath();
      ctx.moveTo(q.pts[0].sx, q.pts[0].sy);
      ctx.lineTo(q.pts[1].sx, q.pts[1].sy);
      ctx.lineTo(q.pts[2].sx, q.pts[2].sy);
      ctx.lineTo(q.pts[3].sx, q.pts[3].sy);
      ctx.closePath();

      ctx.fillStyle = colorRamp(q.avgZ / safeMaxZ);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }

    // Axis labels
    ctx.fillStyle = '#475569';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    const xLabelPos = project(2.25, -2, 0);
    const yLabelPos = project(-2, 2.25, 0);
    const zLabelPos = project(-2, -2, safeMaxZ * 0.9);
    ctx.fillText('x = 2', xLabelPos.sx - 16, xLabelPos.sy + 14);
    ctx.fillText('y = 2', yLabelPos.sx - 20, yLabelPos.sy + 14);
    ctx.fillText(`z ≈ ${Math.round(safeMaxZ)}`, zLabelPos.sx - 20, zLabelPos.sy - 8);
  }, [c1, c2, yawDeg, pitchDeg, zMax]);

  const handleReset = () => {
    setC1(2);
    setC2(1);
    setYawDeg(38);
    setPitchDeg(30);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: 3D Canvas */}
        <div className="lg:col-span-7 p-4 bg-white flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <div className="text-xs font-semibold text-slate-500">3D Surface Mesh (`surf(X, Y, Z)`)</div>
              <MathBlock
                tex={`z_1 = ${c1.toFixed(1)}\\,e^{y+2x} + ${c2.toFixed(1)}\\,e^{y+3x}`}
                className="text-sm mt-0.5"
              />
            </div>
            <div className="text-right">
              <div className="text-[11px] text-slate-500">Peak Deflection at (2, 2)</div>
              <div className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                {zMax.toFixed(1)}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              className="w-full max-w-[640px] h-auto rounded-lg border border-slate-100"
              aria-label="Interactive 3D surface plot of elastic plate deflection"
            />
          </div>
        </div>

        {/* Right: Parameter Controls */}
        <div className="lg:col-span-5 p-5 bg-slate-50/50 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-slate-900">Surface Parameters & View</h4>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Slide Defaults</span>
              </button>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="plate-c1">Constant C₁ (mode e^(y+2x))</label>
                <span className="font-mono tabular-nums text-blue-700">{c1.toFixed(1)}</span>
              </div>
              <input
                id="plate-c1"
                type="range"
                min={0.5}
                max={4}
                step={0.5}
                value={c1}
                onChange={(e) => setC1(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="plate-c2">Constant C₂ (mode e^(y+3x))</label>
                <span className="font-mono tabular-nums text-blue-700">{c2.toFixed(1)}</span>
              </div>
              <input
                id="plate-c2"
                type="range"
                min={0.5}
                max={3}
                step={0.5}
                value={c2}
                onChange={(e) => setC2(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="plate-yaw">Azimuth Rotation</label>
                <span className="font-mono tabular-nums text-slate-700">{yawDeg}°</span>
              </div>
              <input
                id="plate-yaw"
                type="range"
                min={-65}
                max={75}
                step={1}
                value={yawDeg}
                onChange={(e) => setYawDeg(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="plate-pitch">Elevation Tilt</label>
                <span className="font-mono tabular-nums text-slate-700">{pitchDeg}°</span>
              </div>
              <input
                id="plate-pitch"
                type="range"
                min={15}
                max={65}
                step={1}
                value={pitchDeg}
                onChange={(e) => setPitchDeg(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3.5">
            <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
              Synced MATLAB Plotting Call
            </div>
            <pre className="font-mono text-xs text-slate-800 overflow-x-auto leading-relaxed">
{`[X, Y] = meshgrid(-2:0.2:2);
Z = f(X, Y, ${c1.toFixed(1)}, ${c2.toFixed(1)});
surf(X, Y, Z)`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
