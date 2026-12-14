import React from 'react';
import { SimulationId } from '../../types/course';
import { SymbolicStepperSim } from './SymbolicStepperSim';
import { PlateSurfaceSim } from './PlateSurfaceSim';
import { HeatDiffusionSim } from './HeatDiffusionSim';
import { GammaBetaSim } from './GammaBetaSim';
import { SeriesConvergenceSim } from './SeriesConvergenceSim';
import { CoupledOdeSim } from './CoupledOdeSim';

interface SimulationPanelProps {
  id: SimulationId;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({ id }) => {
  switch (id) {
    case 'symbolic-stepper':
      return <SymbolicStepperSim />;
    case 'plate-surface':
      return <PlateSurfaceSim />;
    case 'heat-diffusion':
      return <HeatDiffusionSim />;
    case 'gamma-beta-explorer':
      return <GammaBetaSim />;
    case 'series-convergence':
      return <SeriesConvergenceSim />;
    case 'coupled-ode':
      return <CoupledOdeSim />;
  }
};
