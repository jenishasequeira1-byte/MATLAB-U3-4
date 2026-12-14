import React, { useMemo, useState } from 'react';
import { MathBlock } from '../MathBlock';
import { betaFn, gammaFn } from '../../utils/mathEval';

export const GammaBetaSim: React.FC = () => {
  const [mode, setMode] = useState<'gamma' | 'beta'>('gamma');
  const [probeX, setProbeX] = useState(1.5);
  const [mVal, setMVal] = useState(2);
  const [nVal, setNVal] = useState(3);

  // Plot dimensions
  const width = 580;
  const height = 270;
  const padL = 46;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  // Gamma & 1/Gamma SVG paths over [-5, 5], y clipped to [-10, 10]
  const { gammaBranches, recipPath, integerDots } = useMemo(() => {
    const xMin = -5;
    const xMax = 5;
    const yMin = -10;
    const yMax = 10;
    const toSx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toSy = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

    const branches: string[] = [];
    let current = '';
    const steps = 650;

    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      // Skip close to poles at 0, -1, -2, -3, -4, -5
      if (x <= 0.02 && Math.abs(x - Math.round(x)) < 0.03) {
        if (current) {
          branches.push(current);
          current = '';
        }
        continue;
      }
      const g = gammaFn(x);
      if (!Number.isFinite(g) || Math.abs(g) > 10.5) {
        if (current) {
          branches.push(current);
          current = '';
        }
        continue;
      }
      const sx = toSx(x);
      const sy = toSy(g);
      current += `${current === '' ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)} `;
    }
    if (current) branches.push(current);

    let rPath = '';
    for (let i = 0; i <= 300; i++) {
      const x = xMin + (i / 300) * (xMax - xMin);
      const g = gammaFn(x);
      const rec = !Number.isFinite(g) ? 0 : 1 / g;
      const clamped = Math.max(yMin, Math.min(yMax, rec));
      const sx = toSx(x);
      const sy = toSy(clamped);
      rPath += `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)} `;
    }

    const dots = [1, 2, 3].map((n) => ({
      n,
      val: gammaFn(n),
      sx: toSx(n),
      sy: toSy(gammaFn(n)),
    }));

    return { gammaBranches: branches, recipPath: rPath, integerDots: dots };
  }, [plotW, plotH]);

  // Beta integrand path on [0, 1]
  const { betaAreaPath, betaLinePath, betaMaxY } = useMemo(() => {
    const samples = 100;
    const vals: { x: number; y: number }[] = [];
    let maxY = 0.25;
    for (let i = 0; i <= samples; i++) {
      const x = Math.min(0.995, Math.max(0.005, i / samples));
      const y = Math.pow(x, mVal - 1) * Math.pow(1 - x, nVal - 1);
      const safeY = Number.isFinite(y) ? Math.min(y, 8) : 8;
      if (safeY > maxY) maxY = safeY;
      vals.push({ x: i / samples, y: safeY });
    }
    const toSx = (x: number) => padL + x * plotW;
    const toSy = (y: number) => padT + plotH - (y / (maxY * 1.15)) * plotH;

    let line = '';
    let area = `M ${toSx(0).toFixed(1)} ${toSy(0).toFixed(1)} `;
    vals.forEach((pt, idx) => {
      const sx = toSx(pt.x);
      const sy = toSy(pt.y);
      line += `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)} `;
      area += `L ${sx.toFixed(1)} ${sy.toFixed(1)} `;
    });
    area += `L ${toSx(1).toFixed(1)} ${toSy(0).toFixed(1)} Z`;
    return { betaAreaPath: area, betaLinePath: line, betaMaxY: maxY * 1.15 };
  }, [mVal, nVal, plotW, plotH]);

  const probeGamma = gammaFn(probeX);
  const probeRecip = Number.isFinite(probeGamma) ? 1 / probeGamma : 0;
  const betaVal = betaFn(mVal, nVal);

  const probeSx = padL + ((probeX + 5) / 10) * plotW;
  const probeSy =
    Number.isFinite(probeGamma) && Math.abs(probeGamma) <= 10
      ? padT + ((10 - probeGamma) / 20) * plotH
      : null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setMode('gamma')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'gamma' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Γ(x) & 1/Γ(x) Plotter (Page 63)
          </button>
          <button
            type="button"
            onClick={() => setMode('beta')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'beta' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Beta B(m, n) Integral & Identity
          </button>
        </div>

        <div className="text-xs text-slate-600">
          {mode === 'gamma' ? (
            <span>Poles at non-positive integers: 0, −1, −2, −3, −4</span>
          ) : (
            <MathBlock tex="B(m,n) = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}" className="text-xs" />
          )}
        </div>
      </div>

      {mode === 'gamma' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-8 p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Plot of Gamma(x) and 1/Gamma(x)">
              {/* Y Grid */}
              {[-10, -5, 0, 5, 10].map((yVal) => {
                const y = padT + ((10 - yVal) / 20) * plotH;
                return (
                  <g key={yVal}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={width - padR}
                      y2={y}
                      stroke={yVal === 0 ? '#94A3B8' : '#E2E8F0'}
                      strokeWidth={yVal === 0 ? 1.2 : 1}
                    />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {yVal}
                    </text>
                  </g>
                );
              })}

              {/* X Grid + Asymptotes */}
              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xVal) => {
                const x = padL + ((xVal + 5) / 10) * plotW;
                const isAsymptote = xVal <= 0;
                return (
                  <g key={xVal}>
                    <line
                      x1={x}
                      y1={padT}
                      x2={x}
                      y2={padT + plotH}
                      stroke={isAsymptote ? '#94A3B8' : '#E2E8F0'}
                      strokeDasharray={isAsymptote ? '4 4' : undefined}
                      strokeWidth="1"
                    />
                    <text x={x} y={padT + plotH + 16} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {xVal}
                    </text>
                  </g>
                );
              })}

              {/* 1/Gamma(x) curve */}
              <path d={recipPath} fill="none" stroke="#D97706" strokeWidth="2" />

              {/* Gamma(x) branches */}
              {gammaBranches.map((d, idx) => (
                <path key={idx} d={d} fill="none" stroke="#0284C7" strokeWidth="2.3" />
              ))}

              {/* Integer factorial dots */}
              {integerDots.map((dot) => (
                <circle key={dot.n} cx={dot.sx} cy={dot.sy} r="4" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
              ))}

              {/* Probe line & dot */}
              <line x1={probeSx} y1={padT} x2={probeSx} y2={padT + plotH} stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />
              {probeSy !== null && <circle cx={probeSx} cy={probeSy} r="5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />}

              {/* Legend */}
              <g transform={`translate(${width - 155}, ${padT + 8})`}>
                <rect x="0" y="0" width="132" height="44" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
                <line x1="10" y1="14" x2="28" y2="14" stroke="#0284C7" strokeWidth="2.3" />
                <text x="34" y="18" fontSize="10.5" fill="#0F172A">Γ(x)</text>
                <line x1="10" y1="30" x2="28" y2="30" stroke="#D97706" strokeWidth="2" />
                <text x="34" y="34" fontSize="10.5" fill="#0F172A">1 / Γ(x)</text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-4 p-5 bg-slate-50/50 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <label htmlFor="gamma-probe">Probe x</label>
                  <span className="font-mono tabular-nums text-blue-700">{probeX.toFixed(2)}</span>
                </div>
                <input
                  id="gamma-probe"
                  type="range"
                  min={-4.5}
                  max={4.5}
                  step={0.05}
                  value={probeX}
                  onChange={(e) => setProbeX(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <div className="text-[11px] text-slate-500">gamma({probeX.toFixed(2)})</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-sky-700 tabular-nums">
                    {Number.isFinite(probeGamma) ? probeGamma.toFixed(4) : 'Inf (Pole)'}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <div className="text-[11px] text-slate-500">1 ./ gamma({probeX.toFixed(2)})</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-amber-700 tabular-nums">
                    {probeRecip.toFixed(4)}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-600 mb-2">Quick Slide Presets</div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: '0.5 (√π)', val: 0.5 },
                    { label: '1.5 (3/2)', val: 1.5 },
                    { label: '2.5 (5/2)', val: 2.5 },
                    { label: '3.5 (7/2)', val: 3.5 },
                    { label: '-0.5', val: -0.5 },
                    { label: '-1.5', val: -1.5 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setProbeX(p.val)}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-mono text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-600 leading-relaxed">
              Notice how <span className="font-semibold text-slate-900">1/Γ(x)</span> crosses zero cleanly at every pole ($0, -1, -2, \dots$) where $\Gamma(x)$ blows up.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-7 p-4">
            <div className="text-xs font-semibold text-slate-500 mb-2">
              Shaded Area = <MathBlock tex={`B(${mVal}, ${nVal}) = \\int_0^1 x^{${(mVal - 1).toFixed(1)}}(1-x)^{${(nVal - 1).toFixed(1)}}\\,dx = ${betaVal.toFixed(4)}`} />
            </div>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Beta function integrand area plot">
              {[0, 0.25, 0.5, 0.75, 1].map((g) => {
                const y = padT + plotH * (1 - g);
                return (
                  <g key={g}>
                    <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {(betaMaxY * g).toFixed(2)}
                    </text>
                  </g>
                );
              })}
              <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />
              <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />

              <path d={betaAreaPath} fill="rgba(29, 78, 216, 0.14)" />
              <path d={betaLinePath} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />

              <text x={padL} y={padT + plotH + 16} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">0</text>
              <text x={padL + plotW / 2} y={padT + plotH + 16} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">0.5</text>
              <text x={padL + plotW} y={padT + plotH + 16} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">1.0</text>
            </svg>
          </div>

          <div className="lg:col-span-5 p-5 bg-slate-50/50 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="beta-m">Shape Parameter m</label>
                <span className="font-mono tabular-nums text-blue-700">{mVal}</span>
              </div>
              <input
                id="beta-m"
                type="range"
                min={0.5}
                max={5}
                step={0.5}
                value={mVal}
                onChange={(e) => setMVal(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="beta-n">Shape Parameter n</label>
                <span className="font-mono tabular-nums text-blue-700">{nVal}</span>
              </div>
              <input
                id="beta-n"
                type="range"
                min={0.5}
                max={5}
                step={0.5}
                value={nVal}
                onChange={(e) => setNVal(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">beta({mVal}, {nVal})</span>
                <span className="font-mono font-semibold text-blue-700 tabular-nums">{betaVal.toFixed(4)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">Γ({mVal})·Γ({nVal}) / Γ({mVal + nVal})</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {((gammaFn(mVal) * gammaFn(nVal)) / gammaFn(mVal + nVal)).toFixed(4)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'beta(2, 3)', m: 2, n: 3 },
                { label: 'beta(3/2, 5/2)', m: 1.5, n: 2.5 },
                { label: 'beta(1/2, 1/2)', m: 0.5, n: 0.5 },
                { label: 'beta(3, 4)', m: 3, n: 4 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setMVal(p.m);
                    setNVal(p.n);
                  }}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-mono text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
