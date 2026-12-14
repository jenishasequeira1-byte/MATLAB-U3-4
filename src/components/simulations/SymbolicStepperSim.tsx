import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { MathBlock } from '../MathBlock';

interface TraceProblem {
  id: string;
  label: string;
  titleTex: string;
  steps: {
    stepLabel: string;
    codeLine: string;
    workspaceState: { name: string; tex: string }[];
    explanation: string;
  }[];
}

const TRACE_PROBLEMS: TraceProblem[] = [
  {
    id: 'paraboloid',
    label: 'z = (x−a)² + (y−b)²',
    titleTex: 'z = (x - a)^2 + (y - b)^2',
    steps: [
      {
        stepLabel: '1. Declare Symbols',
        codeLine: 'syms x y a b p q',
        workspaceState: [
          { name: 'Symbols', tex: 'x,\\; y,\\; a,\\; b,\\; p,\\; q \\in \\text{sym}' },
        ],
        explanation: 'Creates algebraic symbols so MATLAB does not expect numeric values.',
      },
      {
        stepLabel: '2. Define Surface',
        codeLine: 'z = (x - a)^2 + (y - b)^2;',
        workspaceState: [{ name: 'z', tex: '(x - a)^2 + (y - b)^2' }],
        explanation: 'Stores the 2-parameter family of shifted paraboloids in symbolic variable z.',
      },
      {
        stepLabel: '3. Differentiate (p, q)',
        codeLine: 'eq1 = p == diff(z, x);  eq2 = q == diff(z, y);',
        workspaceState: [
          { name: 'eq1', tex: 'p = 2(x - a)' },
          { name: 'eq2', tex: 'q = 2(y - b)' },
        ],
        explanation: 'Takes partial derivatives w.r.t. x and y to produce two equations involving a and b.',
      },
      {
        stepLabel: '4. Isolate Constants',
        codeLine: 'a_val = solve(eq1, a);  b_val = solve(eq2, b);',
        workspaceState: [
          { name: 'a_val', tex: 'x - \\frac{p}{2}' },
          { name: 'b_val', tex: 'y - \\frac{q}{2}' },
        ],
        explanation: 'Solves eq1 for a and eq2 for b in terms of x, y, p, q.',
      },
      {
        stepLabel: '5. Substitute into z',
        codeLine: 'pde = subs(subs(z, a, a_val), b, b_val)',
        workspaceState: [{ name: 'pde', tex: '\\frac{p^2}{4} + \\frac{q^2}{4} \\quad (= z)' }],
        explanation: 'Eliminates both arbitrary constants a and b, leaving the first-order PDE 4z = p² + q².',
      },
    ],
  },
  {
    id: 'product',
    label: 'z = (x+a)(y+b)',
    titleTex: 'z = (x + a)(y + b)',
    steps: [
      {
        stepLabel: '1. Declare Symbols',
        codeLine: 'syms x y a b p q',
        workspaceState: [{ name: 'Symbols', tex: 'x,\\; y,\\; a,\\; b,\\; p,\\; q \\in \\text{sym}' }],
        explanation: 'Initializes symbolic variables for coordinates, constants, and partial derivatives.',
      },
      {
        stepLabel: '2. Define Surface',
        codeLine: 'z = (x + a)*(y + b);',
        workspaceState: [{ name: 'z', tex: '(x + a)(y + b)' }],
        explanation: 'Defines the surface product.',
      },
      {
        stepLabel: '3. Differentiate (p, q)',
        codeLine: 'eq1 = p == diff(z, x);  eq2 = q == diff(z, y);',
        workspaceState: [
          { name: 'eq1', tex: 'p = y + b' },
          { name: 'eq2', tex: 'q = x + a' },
        ],
        explanation: 'Notice p contains ONLY b and q contains ONLY a!',
      },
      {
        stepLabel: '4. Cross-Solve Constants',
        codeLine: 'b_val = solve(eq1, b);  a_val = solve(eq2, a);',
        workspaceState: [
          { name: 'b_val', tex: 'p - y' },
          { name: 'a_val', tex: 'q - x' },
        ],
        explanation: 'Solve eq1 for b and eq2 for a.',
      },
      {
        stepLabel: '5. Substitute into z',
        codeLine: 'pde = subs(subs(z, a, a_val), b, b_val)',
        workspaceState: [{ name: 'pde', tex: 'p \\cdot q \\quad (= z)' }],
        explanation: '(x + q - x)(y + p - y) simplifies cleanly to z = pq.',
      },
    ],
  },
  {
    id: 'radial-func',
    label: 'z = xy + f(x²+y²)',
    titleTex: 'z = xy + f(x^2 + y^2)',
    steps: [
      {
        stepLabel: '1. Declare Symbols',
        codeLine: 'syms x y p q a;  syms f(u)',
        workspaceState: [{ name: 'a', tex: 'a \\equiv f\'(u)' }],
        explanation: 'Symbol `a` acts as a placeholder for the unknown derivative f\'(u).',
      },
      {
        stepLabel: '2. Define Function',
        codeLine: 'u = x^2 + y^2;  z = x*y + f(u);',
        workspaceState: [{ name: 'u', tex: 'x^2 + y^2' }],
        explanation: 'Stores inner expression u(x,y).',
      },
      {
        stepLabel: '3. Chain Rule Partials',
        codeLine: 'eq1 = p == diff(x*y,x)+a*diff(u,x);  eq2 = q == diff(x*y,y)+a*diff(u,y);',
        workspaceState: [
          { name: 'eq1', tex: 'p = y + 2ax' },
          { name: 'eq2', tex: 'q = x + 2ay' },
        ],
        explanation: 'Applies the chain rule ∂/∂x f(u) = f\'(u)·u_x = 2ax.',
      },
      {
        stepLabel: '4. Eliminate f\'(u)',
        codeLine: 'result = eliminate([eq1, eq2], a);',
        workspaceState: [{ name: 'result', tex: 'p y - q x + x^2 - y^2' }],
        explanation: 'Solves for `a` from one equation and eliminates it from the other.',
      },
      {
        stepLabel: '5. Express PDE = 0',
        codeLine: 'pde = simplify(result) == 0',
        workspaceState: [{ name: 'pde', tex: 'x^2 - qx - y^2 + py = 0' }],
        explanation: 'Returns the exact first-order PDE free of arbitrary function f.',
      },
    ],
  },
  {
    id: 'wave',
    label: 'z = f(x+at) + g(x−at)',
    titleTex: 'z = f(x + at) + g(x - at)',
    steps: [
      {
        stepLabel: '1. Declare Symbols',
        codeLine: 'syms x t a p q m n;  syms z(x,t)',
        workspaceState: [
          { name: 'm, n', tex: 'm \\equiv f\'\'(u),\\; n \\equiv g\'\'(v)' },
          { name: 'p, q', tex: 'p \\equiv z_{xx},\\; q \\equiv z_{tt}' },
        ],
        explanation: 'Second-order derivatives are needed because there are two arbitrary functions f and g.',
      },
      {
        stepLabel: '2. Define Inner Args',
        codeLine: 'u = x + a*t;  v = x - a*t;',
        workspaceState: [
          { name: 'u, v', tex: 'u = x + at,\\quad v = x - at' },
        ],
        explanation: 'Defines traveling wave coordinates u and v.',
      },
      {
        stepLabel: '3. Second Derivatives',
        codeLine: 'eq1 = p == m*diff(u,x)^2 + n*diff(v,x)^2;  eq2 = ...',
        workspaceState: [
          { name: 'eq1', tex: 'p = m + n' },
          { name: 'eq2', tex: 'q = a^2 m + a^2 n' },
        ],
        explanation: 'Differentiates twice w.r.t. x (giving 1²) and twice w.r.t. t (giving (±a)² = a²).',
      },
      {
        stepLabel: '4. Eliminate [m, n]',
        codeLine: 'result = eliminate([eq1, eq2], [m, n]);',
        workspaceState: [{ name: 'result', tex: 'q - a^2 p' }],
        explanation: 'Simultaneously eliminates both f\'\' and g\'\'.',
      },
      {
        stepLabel: '5. Restore Partials',
        codeLine: 'pde = simplify(subs(result,[p,q],[diff(z,x,2),diff(z,t,2)]) == 0)',
        workspaceState: [
          { name: 'pde', tex: '\\frac{\\partial^2 z}{\\partial t^2} = a^2 \\frac{\\partial^2 z}{\\partial x^2}' },
        ],
        explanation: 'Substitutes ∂²z/∂x² and ∂²z/∂t² back in to reveal the 1D Wave Equation.',
      },
    ],
  },
];

export const SymbolicStepperSim: React.FC = () => {
  const [problemIdx, setProblemIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const problem = TRACE_PROBLEMS[problemIdx];
  const currentStep = problem.steps[stepIdx];

  const handleSelectProblem = (idx: number) => {
    setProblemIdx(idx);
    setStepIdx(0);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Problem Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {TRACE_PROBLEMS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectProblem(idx)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                idx === problemIdx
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
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            disabled={stepIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.min(problem.steps.length - 1, s + 1))}
            disabled={stepIdx === problem.steps.length - 1}
            className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            <span>Next Step</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            title="Reset stepper"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Two-zone Interactive Stage + Execution Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Step Timeline */}
        <div className="lg:col-span-5 p-5 space-y-2 bg-slate-50/40">
          <div className="text-xs font-semibold text-slate-500 mb-3">
            Execution Timeline ({stepIdx + 1} / {problem.steps.length})
          </div>
          {problem.steps.map((st, idx) => {
            const active = idx === stepIdx;
            const passed = idx < stepIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`w-full text-left rounded-lg border px-3.5 py-2.5 transition-colors cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50/80 text-slate-900'
                    : passed
                      ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      : 'border-slate-200/80 bg-white/60 text-slate-500 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">{st.stepLabel}</span>
                  <span className="text-[11px] font-mono tabular-nums text-slate-400">
                    {active ? 'ACTIVE' : passed ? 'DONE' : 'PENDING'}
                  </span>
                </div>
                <div className="mt-1 truncate font-mono text-[11.5px] text-blue-800">{st.codeLine}</div>
              </button>
            );
          })}
        </div>

        {/* Right: Symbolic Workspace Output */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-5 bg-white">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-500">Target Surface / Function</span>
              <MathBlock tex={problem.titleTex} className="text-sm font-medium" />
            </div>

            <div className="mt-4">
              <div className="text-xs font-semibold text-slate-500">Current Line Executed</div>
              <pre className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-blue-900 overflow-x-auto">
                {currentStep.codeLine}
              </pre>
            </div>

            <div className="mt-4">
              <div className="text-xs font-semibold text-slate-500">MATLAB Symbolic Workspace</div>
              <div className="mt-2 space-y-2.5">
                {currentStep.workspaceState.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-3"
                  >
                    <span className="font-mono text-xs font-semibold text-slate-600">{item.name} =</span>
                    <MathBlock tex={item.tex} className="text-base" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">Why this step runs: </span>
            {currentStep.explanation}
          </div>
        </div>
      </div>
    </div>
  );
};
