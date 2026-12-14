import React from 'react';
import { SimulationId } from '../types/course';
import { SimulationPanel } from './simulations/SimulationPanel';

interface LabSpec {
  id: SimulationId;
  unitLabel: string;
  title: string;
  description: string;
}

const LABS: LabSpec[] = [
  {
    id: 'symbolic-stepper',
    unitLabel: 'Unit 3.1 · Pages 1–9',
    title: 'Symbolic PDE Formation Tracer',
    description:
      'Step line-by-line through constant elimination and arbitrary function elimination (`eliminate`) to see how MATLAB transforms surfaces into PDEs.',
  },
  {
    id: 'plate-surface',
    unitLabel: 'Unit 3.2 · Pages 22–24',
    title: 'Elastic Plate 3D Surface Explorer (`surf`)',
    description:
      'Rotate and tune constants C₁ and C₂ for the complementary solution z₁ = C₁e^(y+2x) + C₂e^(y+3x) over [-2, 2] × [-2, 2].',
  },
  {
    id: 'heat-diffusion',
    unitLabel: 'Unit 3.3 · Pages 35–54',
    title: '1D Heat & Chemical Diffusion Simulator',
    description:
      'Animate cooling metal rods, chemical pipelines, and river pollutant dispersion across all four industrial case studies.',
  },
  {
    id: 'gamma-beta-explorer',
    unitLabel: 'Unit 4.1 · Pages 57–65',
    title: 'Gamma Γ(x) & Beta B(m, n) Function Lab',
    description:
      'Inspect poles and 1/Γ(x) crossings over [-5, 5] and verify the Beta–Gamma identity on live area-under-curve slices.',
  },
  {
    id: 'series-convergence',
    unitLabel: 'Unit 4.2 · Pages 73–81',
    title: 'Power Series & Bessel Convergence Lab',
    description:
      'Vary truncation degree N to compare Taylor polynomials against cos(x) and the 6-term Bessel series against built-in besselj(1/2, x).',
  },
  {
    id: 'coupled-ode',
    unitLabel: 'Unit 4.3 · Pages 84–91',
    title: 'Coupled Special Functions + dsolve() Workbench',
    description:
      'Inspect all four capstone problems: Stage 1 computes K from Beta/Gamma integrals and Stage 2 solves y″ + y = Kx².',
  },
];

export const SimulationsGalleryView: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-12 pb-16">
      <header className="border-b border-slate-200 pb-6">
        <div className="text-xs font-medium text-slate-500">
          Interactive Mathematics & MATLAB Laboratories
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          Interactive Simulations
        </h1>
        <p className="mt-2 text-base text-slate-600 max-w-2xl">
          Manipulate parameters, scrub time, rotate 3D surfaces, and verify series convergence directly in your browser.
        </p>
      </header>

      <div className="space-y-12">
        {LABS.map((lab) => (
          <section key={lab.id} className="space-y-3">
            <div>
              <div className="text-xs font-medium text-slate-500">{lab.unitLabel}</div>
              <h2 className="mt-1 font-display text-xl font-semibold text-slate-900">{lab.title}</h2>
              <p className="mt-1 text-sm text-slate-600 max-w-2xl">{lab.description}</p>
            </div>
            <SimulationPanel id={lab.id} />
          </section>
        ))}
      </div>
    </div>
  );
};
