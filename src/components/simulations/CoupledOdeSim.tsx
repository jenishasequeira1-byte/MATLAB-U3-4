import React, { useMemo, useState } from 'react';
import { MathBlock } from '../MathBlock';

interface CapstonePreset {
  id: string;
  label: string;
  type: 'Beta' | 'Gamma';
  distTitle: string;
  distTex: string;
  totalLabel: string;
  kFormulaTex: string;
  K: number;
  solTex: string;
  xLabel: string;
  xMax: number;
  evalDist: (x: number, K: number) => number;
}

const CAPSTONE_PRESETS: CapstonePreset[] = [
  {
    id: 'sensor',
    label: '1. Temp Sensor',
    type: 'Beta',
    distTitle: 'Heat Generation q(x)',
    distTex: 'q(x) = K x^2(1-x)^3,\\; 0 \\le x \\le 1',
    totalLabel: '60 W',
    kFormulaTex: 'K = \\frac{60}{B(3, 4)} = 3600',
    K: 3600,
    solTex: 'y(x) = 3600(x^2 - 2 + 2\\cos x)',
    xLabel: 'x (0 to 1)',
    xMax: 1,
    evalDist: (x, K) => K * x * x * Math.pow(1 - x, 3),
  },
  {
    id: 'channel',
    label: '2. Comm Channel',
    type: 'Beta',
    distTitle: 'Energy Distribution q(x)',
    distTex: 'q(x) = K x(1-x)^2,\\; 0 \\le x \\le 1',
    totalLabel: '24 J',
    kFormulaTex: 'K = \\frac{24}{B(2, 3)} = 288',
    K: 288,
    solTex: 'y(x) = 576\\cos x + 288x^2 - 576',
    xLabel: 'x (0 to 1)',
    xMax: 1,
    evalDist: (x, K) => K * x * Math.pow(1 - x, 2),
  },
  {
    id: 'capacitor',
    label: '3. Capacitor',
    type: 'Gamma',
    distTitle: 'Power Dissipation P(t)',
    distTex: 'P(t) = K t e^{-t/2},\\; t \\ge 0',
    totalLabel: '48 J',
    kFormulaTex: 'K = \\frac{48}{2^2\\Gamma(2)} = 12',
    K: 12,
    solTex: 'y(x) = 24\\cos x + 12x^2 - 24',
    xLabel: 't (0 to 10)',
    xMax: 10,
    evalDist: (t, K) => K * t * Math.exp(-t / 2),
  },
  {
    id: 'cpu',
    label: '4. CPU Workload',
    type: 'Gamma',
    distTitle: 'Workload Rate P(t)',
    distTex: 'P(t) = K t^2 e^{-t},\\; t \\ge 0',
    totalLabel: '48 units',
    kFormulaTex: 'K = \\frac{48}{\\Gamma(3)} = 24',
    K: 24,
    solTex: 'y(x) = 48\\cos x + 24x^2 - 48',
    xLabel: 't (0 to 8)',
    xMax: 8,
    evalDist: (t, K) => K * t * t * Math.exp(-t),
  },
];

export const CoupledOdeSim: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const preset = CAPSTONE_PRESETS[idx];

  const width = 320;
  const height = 190;
  const padL = 44;
  const padR = 14;
  const padT = 16;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const { distArea, distLine, distMaxY, odeLine, odeMaxY } = useMemo(() => {
    const samples = 80;
    const dPts: { x: number; y: number }[] = [];
    let dMax = 1;
    for (let i = 0; i <= samples; i++) {
      const x = (i / samples) * preset.xMax;
      const y = preset.evalDist(x, preset.K);
      if (y > dMax) dMax = y;
      dPts.push({ x, y });
    }
    const dMaxPad = dMax * 1.15;
    const toSxD = (x: number) => padL + (x / preset.xMax) * plotW;
    const toSyD = (y: number) => padT + plotH - (y / dMaxPad) * plotH;

    let dLine = '';
    let dArea = `M ${toSxD(0).toFixed(1)} ${toSyD(0).toFixed(1)} `;
    dPts.forEach((p, i) => {
      const sx = toSxD(p.x);
      const sy = toSyD(p.y);
      dLine += `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)} `;
      dArea += `L ${sx.toFixed(1)} ${sy.toFixed(1)} `;
    });
    dArea += `L ${toSxD(preset.xMax).toFixed(1)} ${toSyD(0).toFixed(1)} Z`;

    // ODE curve over [0, 3]
    const odeXMax = 3;
    let oMax = 1;
    const oPts: { x: number; y: number }[] = [];
    for (let i = 0; i <= samples; i++) {
      const x = (i / samples) * odeXMax;
      const y = preset.K * (x * x - 2 + 2 * Math.cos(x));
      if (y > oMax) oMax = y;
      oPts.push({ x, y });
    }
    const oMaxPad = oMax * 1.1;
    const toSxO = (x: number) => padL + (x / odeXMax) * plotW;
    const toSyO = (y: number) => padT + plotH - (y / oMaxPad) * plotH;

    let oLine = '';
    oPts.forEach((p, i) => {
      oLine += `${i === 0 ? 'M' : 'L'} ${toSxO(p.x).toFixed(1)} ${toSyO(p.y).toFixed(1)} `;
    });

    return {
      distArea: dArea,
      distLine: dLine,
      distMaxY: dMaxPad,
      odeLine: oLine,
      odeMaxY: oMaxPad,
    };
  }, [preset, plotW, plotH]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {CAPSTONE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                i === idx
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="text-xs font-medium text-slate-600">
          Stage 1: {preset.type} Function · Total = {preset.totalLabel} · Stage 2: dsolve()
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
        {/* Stage 1: Distribution */}
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Stage 1 · {preset.distTitle}</span>
            <MathBlock tex={preset.kFormulaTex} className="text-xs" />
          </div>
          <MathBlock tex={preset.distTex} className="text-sm" />
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label={preset.distTitle}>
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />
            <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />
            <text x={padL - 6} y={padT + 8} textAnchor="end" fontSize="9.5" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
              {Math.round(distMaxY)}
            </text>
            <text x={padL - 6} y={padT + plotH + 3} textAnchor="end" fontSize="9.5" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
              0
            </text>
            <path d={distArea} fill="rgba(2, 132, 199, 0.14)" />
            <path d={distLine} fill="none" stroke="#0284C7" strokeWidth="2.4" />
            <text x={padL + plotW / 2} y={height - 6} textAnchor="middle" fontSize="10" fill="#475569">
              {preset.xLabel} (Area = {preset.totalLabel})
            </text>
          </svg>
        </div>

        {/* Stage 2: ODE Response */}
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Stage 2 · ODE Response y(x)</span>
            <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">K = {preset.K}</span>
          </div>
          <MathBlock tex={preset.solTex} className="text-sm" />
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="ODE response curve y(x)">
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />
            <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />
            <text x={padL - 6} y={padT + 8} textAnchor="end" fontSize="9.5" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
              {Math.round(odeMaxY)}
            </text>
            <text x={padL - 6} y={padT + plotH + 3} textAnchor="end" fontSize="9.5" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
              0
            </text>
            <path d={odeLine} fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
            <text x={padL + plotW / 2} y={height - 6} textAnchor="middle" fontSize="10" fill="#475569">
              x ∈ [0, 3] with y(0) = 0, y′(0) = 0
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};
