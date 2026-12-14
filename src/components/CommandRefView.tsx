import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { COMMANDS } from '../data/commands';

type CategoryFilter = 'All' | 'Symbolic' | 'Solvers' | 'Plotting' | 'Special Functions';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Symbolic',
  'Solvers',
  'Plotting',
  'Special Functions',
];

export const CommandRefView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMANDS.filter((cmd) => {
      const catOk = category === 'All' || cmd.category === category;
      const textOk =
        !q ||
        cmd.command.toLowerCase().includes(q) ||
        cmd.purpose.toLowerCase().includes(q) ||
        cmd.syntax.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-16">
      <header className="border-b border-slate-200 pb-6">
        <div className="text-xs font-medium text-slate-500">
          MATLAB Symbolic & Numerical Reference · Units 3 & 4
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          MATLAB Command Reference
        </h1>
        <p className="mt-2 text-base text-slate-600 max-w-2xl">
          Every symbolic command, ODE solver, 2D/3D plotter, and special function introduced across the 92-slide course.
        </p>
      </header>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter commands (e.g. dsolve, beta)..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Reference Table / List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No commands match “{query}”. Try clearing your search filter.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">Command</th>
                  <th className="px-5 py-3.5">Syntax</th>
                  <th className="px-5 py-3.5">Purpose & Slide</th>
                  <th className="px-5 py-3.5">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((item) => (
                  <tr key={item.command} className="hover:bg-slate-50/70 transition-colors align-top">
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="font-mono font-semibold text-blue-700">{item.command}</div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{item.category}</div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-800 whitespace-nowrap">
                      {item.syntax}
                    </td>
                    <td className="px-5 py-4 text-slate-700 max-w-md leading-relaxed">
                      <p>{item.purpose}</p>
                      <div className="mt-1 text-xs text-slate-500">{item.slidePage}</div>
                    </td>
                    <td className="px-5 py-4">
                      <code className="block rounded bg-slate-50 border border-slate-200 px-2.5 py-1.5 font-mono text-xs text-slate-800 whitespace-pre">
                        {item.example}
                      </code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
