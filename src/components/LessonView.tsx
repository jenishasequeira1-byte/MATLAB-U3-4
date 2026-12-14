import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { Lesson, ModuleGroup } from '../types/course';
import { MathBlock, RichMathText } from './MathBlock';
import { MatlabCodeBlock } from './MatlabCodeBlock';
import { SimulationPanel } from './simulations/SimulationPanel';

interface LessonViewProps {
  lesson: Lesson;
  moduleInfo: ModuleGroup;
  isCompleted: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  onToggleComplete: (lessonId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  moduleInfo,
  isCompleted,
  hasPrev,
  hasNext,
  onToggleComplete,
  onPrev,
  onNext,
}) => {
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  useEffect(() => {
    setSelectedOpt(null);
  }, [lesson.id]);

  const isCorrect = selectedOpt === lesson.checkQuestion.correctIndex;

  return (
    <article className="space-y-10 pb-16">
      {/* Lesson Header */}
      <header className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span>{moduleInfo.number}: {moduleInfo.title}</span>
          <span aria-hidden="true">·</span>
          <span>Lesson {lesson.number}</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.slideRange}</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.duration}</span>
          {isCompleted && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Completed</span>
              </span>
            </>
          )}
        </div>

        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-3xl">
          {lesson.title}
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600 max-w-3xl">
          <RichMathText text={lesson.summary} />
        </p>
      </header>

      {/* Section 1: Core Intuition */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-slate-900">
          01. {lesson.intuitionTitle}
        </h2>
        <div className="space-y-3 text-[15.5px] leading-[1.7] text-slate-700 max-w-3xl">
          {lesson.intuitionBody.map((para, idx) => (
            <p key={idx}>
              <RichMathText text={para} />
            </p>
          ))}
        </div>

        {lesson.keyFormulaTex && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white px-6 py-5">
            <div className="text-xs font-semibold text-slate-500 mb-2">Core Mathematical Relation</div>
            <MathBlock tex={lesson.keyFormulaTex} display className="text-base sm:text-lg" />
            {lesson.keyFormulaCaption && (
              <p className="mt-2 text-xs text-slate-500">{lesson.keyFormulaCaption}</p>
            )}
          </div>
        )}
      </section>

      {/* Section 2: Step-by-Step Derivation */}
      <section className="space-y-4 pt-2 border-t border-slate-200/80">
        <h2 className="font-display text-xl font-semibold text-slate-900 pt-4">
          02. Step-by-Step Derivation & MATLAB Logic
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {lesson.derivationSteps.map((step, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5"
            >
              <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm leading-relaxed text-slate-700">
                <RichMathText text={step.explanation} />
              </p>
              {step.tex && (
                <div className="rounded-lg bg-slate-50 border border-slate-200/70 px-4 py-2.5">
                  <MathBlock tex={step.tex} display className="text-sm" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Interactive Simulation (if present) */}
      {lesson.simulationId && (
        <section className="space-y-3 pt-2 border-t border-slate-200/80">
          <div className="pt-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              03. Interactive Lab & Visualization
            </h2>
            {lesson.simulationCaption && (
              <p className="mt-1 text-sm text-slate-600">
                <RichMathText text={lesson.simulationCaption} />
              </p>
            )}
          </div>
          <SimulationPanel id={lesson.simulationId} />
        </section>
      )}

      {/* Section 4: Worked MATLAB Programs & Outputs */}
      <section className="space-y-5 pt-2 border-t border-slate-200/80">
        <div className="pt-4">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {lesson.simulationId ? '04.' : '03.'} Worked MATLAB Code & Outputs
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Complete executable scripts and Command Window outputs directly from the lecture slides.
          </p>
        </div>

        <div className="space-y-6">
          {lesson.examples.map((ex) => (
            <MatlabCodeBlock key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 5: Quick Check */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <div className="text-xs font-semibold text-slate-500">Check Your Understanding</div>
          <h3 className="mt-1 text-base font-semibold text-slate-900">
            <RichMathText text={lesson.checkQuestion.prompt} />
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {lesson.checkQuestion.options.map((opt, idx) => {
            const chosen = selectedOpt === idx;
            const correctChoice = idx === lesson.checkQuestion.correctIndex;
            let btnStyle = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
            if (selectedOpt !== null) {
              if (correctChoice) {
                btnStyle = 'border-emerald-600 bg-emerald-50/70 text-emerald-950';
              } else if (chosen) {
                btnStyle = 'border-red-500 bg-red-50/70 text-red-950';
              } else {
                btnStyle = 'border-slate-200 bg-slate-50/40 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedOpt(idx)}
                className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${btnStyle}`}
              >
                <span>
                  <RichMathText text={opt} />
                </span>
                {selectedOpt !== null && correctChoice && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Correct</span>
                  </span>
                )}
                {selectedOpt !== null && chosen && !correctChoice && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                    <XCircle className="h-4 w-4" />
                    <span>Incorrect</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {selectedOpt !== null && (
          <div
            className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                : 'border-slate-200 bg-slate-50 text-slate-800'
            }`}
          >
            <span className="font-semibold">{isCorrect ? 'Spot on: ' : 'Explanation: '}</span>
            <RichMathText text={lesson.checkQuestion.explanation} />
          </div>
        )}
      </section>

      {/* Lesson Footer Controls */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Previous Lesson</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </button>

          {hasNext && (
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onToggleComplete(lesson.id);
                onNext();
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Complete & Next</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
};
