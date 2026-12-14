export type SimulationId =
  | 'symbolic-stepper'
  | 'plate-surface'
  | 'heat-diffusion'
  | 'gamma-beta-explorer'
  | 'series-convergence'
  | 'coupled-ode';

export interface DerivationStep {
  title: string;
  explanation: string;
  tex?: string;
}

export interface CodeExample {
  id: string;
  title: string;
  slidePages: string;
  problemTex?: string;
  problemText?: string;
  code: string;
  outputText: string;
  outputTex?: string;
  lineNotes: { lineMatch: string; note: string }[];
  slideClarification?: string;
}

export interface LessonCheckQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  number: string;
  title: string;
  slideRange: string;
  duration: string;
  summary: string;
  intuitionTitle: string;
  intuitionBody: string[];
  keyFormulaTex?: string;
  keyFormulaCaption?: string;
  derivationSteps: DerivationStep[];
  simulationId?: SimulationId;
  simulationCaption?: string;
  examples: CodeExample[];
  checkQuestion: LessonCheckQuestion;
}

export interface ModuleGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  slideRange: string;
}

export interface CommandEntry {
  command: string;
  syntax: string;
  category: 'Symbolic' | 'Solvers' | 'Plotting' | 'Special Functions';
  purpose: string;
  example: string;
  slidePage: string;
}

export interface QuizQuestion {
  id: string;
  unit: string;
  question: string;
  tex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
