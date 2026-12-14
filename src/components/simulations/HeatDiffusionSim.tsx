import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { MathBlock } from '../MathBlock';

interface HeatPreset {
  id: string;
  label: string;
  lengthLabel: string;
  quantityLabel: string;
  quantityUnit: string;
  diffLabel: string;
  L: number;
  c2: number;
  A: number;
  maxTime: number;
}

const HEAT_PRESETS: HeatPreset[] = [
  {
    id: 'p1',
    label: 'Prob 1: Auto Rod',
    lengthLabel: 'cm',
    quantityLabel: 'Temperature',
    quantityUnit: '°C',
    diffLabel: 'c² (Diffusivity)',
    L: 10,
    c2: 1,
    A: 100,
    maxTime: 25,
  },
  {
    id: 'p2',
    label: 'Prob 2: Pipeline',
    lengthLabel: 'm',
    quantityLabel: 'Temperature',
    quantityUnit: '°C',
    diffLabel: 'c² (m²/s)',
    L: 1,
    c2: 4,
    A: 80,
    maxTime: 0.1,
  },
  {
    id: 'p3',
    label: 'Prob 3: Metal Forming',
    lengthLabel: 'm',
    quantityLabel: 'Temperature',
    quantityUnit: '°C',
    diffLabel: 'c² (m²/s)',
    L: 1,
    c2: 16,
    A: 100,
    maxTime: 0.03,
  },
  {
    id: 'p4',
    label: 'Prob 4: River Spill',
    lengthLabel: 'km',
    quantityLabel: 'Concentration',
    quantityUnit: 'units',
    diffLabel: 'D (km²/hr)',
    L: 1,
    c2: 1,
    A: 100,
    maxTime: 0.4,
  },
];

function heatColor(ratio: number): string {
  // Ratio 0..1: cool slate-blue -> warm amber -> hot red
  const r = Math.max(0, Math.min(1, ratio));
  if (r < 0.5) {
    const u = r * 2;
    return `rgb(${Math.round(14 + 203 * u)}, ${Math.round(165 - 46 * u)}, ${Math.round(233 - 227 * u)})`;
  }
  const u = (r - 0.5) * 2;
  return `rgb(${Math.round(217 + 3 * u)}, ${Math.round(119 - 81 * u)}, ${Math.round(6 + 32 * u)})`;
}

export const HeatDiffusionSim: React.FC = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = HEAT_PRESETS[presetIdx];

  const [L, setL] = useState(preset.L);
  const [c2, setC2] = useState(preset.c2);
  const [A, setA] = useState(preset.A);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);

  const selectPreset = (idx: number) => {
    const next = HEAT_PRESETS[idx];
    setPresetIdx(idx);
    setL(next.L);
    setC2(next.c2);
    setA(next.A);
    setT(0);
    setPlaying(false);
  };

  // Suggested max time so decay reaches ~5-10%
  const decayRate = (c2 * Math.PI * Math.PI) / (L * L);
  const maxT = useMemo(() => Math.max(0.02, Number((2.6 / decayRate).toFixed(3))), [decayRate]);

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtSec = (now - lastTime) / 1000;
      lastTime = now;
      setT((prev) => {
        const next = prev + dtSec * (maxT / 6);
        if (next >= maxT) {
          setPlaying(false);
          return maxT;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, maxT]);

  const decayFactor = Math.exp(-decayRate * t);
  const midpointVal = A * decayFactor;
  const halfLife = Math.LN2 / decayRate;

  // Build SVG path points
  const width = 580;
  const height = 230;
  const padL = 48;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const { currentPath, initialPath, rodSegments } = useMemo(() => {
    const samples = 60;
    let cur = '';
    let init = '';
    const yMaxScale = Math.max(100, A);

    for (let i = 0; i <= samples; i++) {
      const frac = i / samples;
      const sx = padL + frac * plotW;
      const sinVal = Math.sin(Math.PI * frac);
      const uInit = A * sinVal;
      const uCur = uInit * decayFactor;

      const syInit = padT + plotH - (uInit / yMaxScale) * plotH;
      const syCur = padT + plotH - (uCur / yMaxScale) * plotH;

      cur += `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${syCur.toFixed(1)} `;
      init += `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${syInit.toFixed(1)} `;
    }

    const segs = Array.from({ length: 24 }, (_, idx) => {
      const frac = (idx + 0.5) / 24;
      const ratio = (A * Math.sin(Math.PI * frac) * decayFactor) / Math.max(100, A);
      return heatColor(ratio);
    });

    return { currentPath: cur, initialPath: init, rodSegments: segs };
  }, [A, decayFactor, plotW, plotH]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Preset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {HEAT_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPreset(idx)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                idx === presetIdx
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (t >= maxT) setT(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Pause' : 'Animate Cooling'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setT(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Physical Bar + Coordinate Curve */}
        <div className="lg:col-span-7 p-5 space-y-4">
          {/* 1D Physical Rod / River Bar */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
              <span>
                Physical Domain (0 to {L} {preset.lengthLabel}) · Ends fixed at 0 {preset.quantityUnit}
              </span>
              <span className="font-mono tabular-nums text-slate-800">
                Midpoint: {midpointVal.toFixed(1)} {preset.quantityUnit}
              </span>
            </div>
            <div className="flex h-7 rounded-lg overflow-hidden border border-slate-300">
              {rodSegments.map((bg, i) => (
                <div key={i} className="flex-1" style={{ backgroundColor: bg }} />
              ))}
            </div>
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
              <span>x = 0 (0 {preset.quantityUnit})</span>
              <span>x = {(L / 2).toFixed(1)}</span>
              <span>x = {L} (0 {preset.quantityUnit})</span>
            </div>
          </div>

          {/* SVG Temperature Profile */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/40 p-2">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="1D Heat Equation temperature curve">
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((g) => {
                const y = padT + plotH * (1 - g);
                const val = Math.round(Math.max(100, A) * g);
                return (
                  <g key={g}>
                    <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Axes */}
              <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />
              <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />

              {/* Initial condition dashed curve */}
              <path d={initialPath} fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 4" />

              {/* Current curve */}
              <path d={currentPath} fill="none" stroke="#1D4ED8" strokeWidth="2.8" strokeLinecap="round" />

              {/* Legend */}
              <g transform={`translate(${width - 175}, ${padT + 8})`}>
                <rect x="0" y="0" width="150" height="42" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
                <line x1="10" y1="14" x2="28" y2="14" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
                <text x="34" y="18" fontSize="10" fill="#475569">Initial u(x, 0)</text>
                <line x1="10" y1="30" x2="28" y2="30" stroke="#1D4ED8" strokeWidth="2.5" />
                <text x="34" y="34" fontSize="10" fill="#0F172A">Current u(x, t)</text>
              </g>

              <text x={padL + plotW / 2} y={height - 6} textAnchor="middle" fontSize="11" fill="#475569">
                Position x ({preset.lengthLabel})
              </text>
            </svg>
          </div>

          {/* Live Equation Banner */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Exact Symbolic Solution</span>
            <MathBlock
              tex={`u(x,t) = ${A}\\sin\\!\\left(\\frac{\\pi x}{${L}}\\right)e^{-${c2 === 1 ? '' : c2}\\pi^2 t / ${L * L === 1 ? '1' : L * L}}`}
              className="text-sm"
            />
          </div>
        </div>

        {/* Right: Parameter Sliders + Live MATLAB Block */}
        <div className="lg:col-span-5 p-5 bg-slate-50/40 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="heat-t">Elapsed Time t</label>
                <span className="font-mono tabular-nums text-blue-700">{t.toFixed(3)}</span>
              </div>
              <input
                id="heat-t"
                type="range"
                min={0}
                max={maxT}
                step={maxT / 150}
                value={t}
                onChange={(e) => {
                  setPlaying(false);
                  setT(Number(e.target.value));
                }}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="heat-L">Length L ({preset.lengthLabel})</label>
                <span className="font-mono tabular-nums text-slate-800">{L}</span>
              </div>
              <input
                id="heat-L"
                type="range"
                min={1}
                max={12}
                step={1}
                value={L}
                onChange={(e) => setL(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="heat-c2">{preset.diffLabel}</label>
                <span className="font-mono tabular-nums text-slate-800">{c2}</span>
              </div>
              <input
                id="heat-c2"
                type="range"
                min={1}
                max={20}
                step={1}
                value={c2}
                onChange={(e) => setC2(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="heat-A">Initial Peak A ({preset.quantityUnit})</label>
                <span className="font-mono tabular-nums text-slate-800">{A}</span>
              </div>
              <input
                id="heat-A"
                type="range"
                min={20}
                max={120}
                step={10}
                value={A}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[11px] text-slate-500">Eigenvalue λ₁</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  {decayRate > 0 ? (Math.PI / L).toFixed(3) : '0'}²
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[11px] text-slate-500">Remaining %</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {(decayFactor * 100).toFixed(1)}%
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[11px] text-slate-500">Half-Life t₁/₂</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  {halfLife.toFixed(3)}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3.5">
            <div className="text-[11px] font-semibold text-slate-500 mb-1">
              MATLAB Parameter Block (Pages 44–54)
            </div>
            <pre className="font-mono text-xs text-slate-800 leading-relaxed">
{`L  = sym(${L});
c2 = sym(${c2});
A  = sym(${A});`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
