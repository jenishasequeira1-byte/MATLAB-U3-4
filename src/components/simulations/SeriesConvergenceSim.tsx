import React, { useMemo, useState } from 'react';
import { MathBlock } from '../MathBlock';
import { besselHalfExact, besselHalfSeries, powerSeriesCos } from '../../utils/mathEval';

export const SeriesConvergenceSim: React.FC = () => {
  const [tab, setTab] = useState<'power' | 'bessel'>('power');
  const [powerDegree, setPowerDegree] = useState(10);
  const [besselN, setBesselN] = useState(5);

  const width = 580;
  const height = 250;
  const padL = 46;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const powerPlot = useMemo(() => {
    const xMin = -3;
    const xMax = 3;
    const yMin = -1.3;
    const yMax = 1.3;
    const toSx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toSy = (y: number) => padT + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * plotH;

    let exactPath = '';
    let approxPath = '';
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const ex = Math.cos(x);
      const ap = powerSeriesCos(x, powerDegree);
      exactPath += `${i === 0 ? 'M' : 'L'} ${toSx(x).toFixed(1)} ${toSy(ex).toFixed(1)} `;
      approxPath += `${i === 0 ? 'M' : 'L'} ${toSx(x).toFixed(1)} ${toSy(ap).toFixed(1)} `;
    }
    const maxErr = Math.abs(powerSeriesCos(3, powerDegree) - Math.cos(3));
    return { exactPath, approxPath, maxErr };
  }, [powerDegree, plotW, plotH]);

  const besselPlot = useMemo(() => {
    const xMin = 0;
    const xMax = 5;
    const yMin = -0.5;
    const yMax = 0.8;
    const toSx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toSy = (y: number) => padT + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * plotH;

    let exactPath = '';
    let approxPath = '';
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const ex = besselHalfExact(x);
      const ap = besselHalfSeries(x, besselN);
      exactPath += `${i === 0 ? 'M' : 'L'} ${toSx(x).toFixed(1)} ${toSy(ex).toFixed(1)} `;
      approxPath += `${i === 0 ? 'M' : 'L'} ${toSx(x).toFixed(1)} ${toSy(ap).toFixed(1)} `;
    }
    const errAt5 = Math.abs(besselHalfSeries(5, besselN) - besselHalfExact(5));
    return { exactPath, approxPath, errAt5 };
  }, [besselN, plotW, plotH]);

  const powerTermsTex = useMemo(() => {
    const terms = ['1'];
    if (powerDegree >= 2) terms.push('- \\frac{x^2}{2}');
    if (powerDegree >= 4) terms.push('+ \\frac{x^4}{24}');
    if (powerDegree >= 6) terms.push('- \\frac{x^6}{720}');
    if (powerDegree >= 8) terms.push('+ \\frac{x^8}{40320}');
    if (powerDegree >= 10) terms.push('- \\frac{x^{10}}{3628800}');
    return `y(x) = ${terms.join(' ')}`;
  }, [powerDegree]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setTab('power')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'power' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Power Series y″ + y = 0 (Page 74)
          </button>
          <button
            type="button"
            onClick={() => setTab('bessel')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'bessel' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bessel J₁/₂(x) vs besselj() (Page 81)
          </button>
        </div>

        <div className="font-mono text-xs text-slate-600 tabular-nums">
          {tab === 'power'
            ? `Error at x=3: ${powerPlot.maxErr.toExponential(2)}`
            : `Error at x=5: ${besselPlot.errAt5.toExponential(2)}`}
        </div>
      </div>

      {tab === 'power' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-8 p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Power series polynomial vs cos(x)">
              {[-1, -0.5, 0, 0.5, 1].map((yVal) => {
                const y = padT + ((1.3 - yVal) / 2.6) * plotH;
                return (
                  <g key={yVal}>
                    <line x1={padL} y1={y} x2={width - padR} y2={y} stroke={yVal === 0 ? '#94A3B8' : '#E2E8F0'} strokeWidth="1" />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {yVal}
                    </text>
                  </g>
                );
              })}
              {[-3, -2, -1, 0, 1, 2, 3].map((xVal) => {
                const x = padL + ((xVal + 3) / 6) * plotW;
                return (
                  <g key={xVal}>
                    <line x1={x} y1={padT} x2={x} y2={padT + plotH} stroke="#E2E8F0" strokeWidth="1" />
                    <text x={x} y={padT + plotH + 16} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {xVal}
                    </text>
                  </g>
                );
              })}
              <path d={powerPlot.exactPath} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
              <path d={powerPlot.approxPath} fill="none" stroke="#1D4ED8" strokeWidth="2.6" />

              <g transform={`translate(${width - 175}, ${padT + 8})`}>
                <rect x="0" y="0" width="152" height="44" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
                <line x1="10" y1="14" x2="28" y2="14" stroke="#1D4ED8" strokeWidth="2.5" />
                <text x="34" y="18" fontSize="10" fill="#0F172A">Series (N = {powerDegree})</text>
                <line x1="10" y1="30" x2="28" y2="30" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
                <text x="34" y="34" fontSize="10" fill="#475569">Exact cos(x)</text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-4 p-5 bg-slate-50/50 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="series-deg">Maximum Power N</label>
                <span className="font-mono tabular-nums text-blue-700">x^{powerDegree}</span>
              </div>
              <input
                id="series-deg"
                type="range"
                min={0}
                max={10}
                step={2}
                value={powerDegree}
                onChange={(e) => setPowerDegree(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3.5">
              <div className="text-[11px] font-semibold text-slate-500 mb-1">Generated Polynomial</div>
              <MathBlock tex={powerTermsTex} display className="text-xs" />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              At <span className="font-mono">N = 2</span>, the parabola shoots below −1 quickly. By{' '}
              <span className="font-mono">N = 10</span> (Slide 74), the series is visually indistinguishable from $\cos(x)$ across $[-3, 3]$.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-8 p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Bessel series vs built-in besselj(1/2, x)">
              {[-0.4, -0.2, 0, 0.2, 0.4, 0.6].map((yVal) => {
                const y = padT + ((0.8 - yVal) / 1.3) * plotH;
                return (
                  <g key={yVal}>
                    <line x1={padL} y1={y} x2={width - padR} y2={y} stroke={yVal === 0 ? '#94A3B8' : '#E2E8F0'} strokeWidth="1" />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {yVal.toFixed(1)}
                    </text>
                  </g>
                );
              })}
              {[0, 1, 2, 3, 4, 5].map((xVal) => {
                const x = padL + (xVal / 5) * plotW;
                return (
                  <g key={xVal}>
                    <line x1={x} y1={padT} x2={x} y2={padT + plotH} stroke="#E2E8F0" strokeWidth="1" />
                    <text x={x} y={padT + plotH + 16} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {xVal}
                    </text>
                  </g>
                );
              })}
              <path d={besselPlot.exactPath} fill="none" stroke="#D97706" strokeWidth="2.4" />
              <path d={besselPlot.approxPath} fill="none" stroke="#0284C7" strokeWidth="2.2" strokeDasharray="6 3" />

              <g transform={`translate(${width - 188}, ${padT + 8})`}>
                <rect x="0" y="0" width="166" height="44" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
                <line x1="10" y1="14" x2="28" y2="14" stroke="#0284C7" strokeWidth="2.2" strokeDasharray="5 2" />
                <text x="34" y="18" fontSize="10" fill="#0F172A">Series ({besselN + 1} terms)</text>
                <line x1="10" y1="30" x2="28" y2="30" stroke="#D97706" strokeWidth="2.2" />
                <text x="34" y="34" fontSize="10" fill="#0F172A">Built-in Bessel J₁/₂</text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-4 p-5 bg-slate-50/50 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="bessel-n">Upper Index N ({besselN + 1} terms)</label>
                <span className="font-mono tabular-nums text-blue-700">k = 0..{besselN}</span>
              </div>
              <input
                id="bessel-n"
                type="range"
                min={1}
                max={8}
                step={1}
                value={besselN}
                onChange={(e) => setBesselN(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-600 leading-relaxed">
              Slide <span className="font-mono font-semibold text-slate-900">N = 5</span> matches Slide 81 directly: both curves overlap on $[0, 4]$, then visibly drift apart near $x = 5$. Slide to <span className="font-mono">N = 7</span> to eliminate the drift!
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
