import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/commands';
import { MathBlock, RichMathText } from './MathBlock';

export const PracticeQuizView: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleReset = () => setAnswers({});

  return (
    <div className="mx-auto max-w-3xl space-y-8 pb-16">
      <header className="border-b border-slate-200 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-slate-500">
            End-to-End Assessment · 10 Questions
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
            Course Mastery Quiz
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Test your understanding across every unit—from PDE formation and 1D Heat modeling to Gamma/Beta integrals and Series solutions.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500">Current Score</div>
            <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
              {correctCount} / {QUIZ_QUESTIONS.length}
              <span className="ml-1.5 text-xs font-normal text-slate-500">
                ({answeredCount} answered)
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Quiz</span>
          </button>
        </div>
      </header>

      <div className="space-y-6">
        {QUIZ_QUESTIONS.map((q, qIdx) => {
          const picked = answers[q.id];
          const hasPicked = picked !== undefined;
          const isRight = picked === q.correctIndex;

          return (
            <section key={q.id} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Question {qIdx + 1} · {q.unit}
                </div>
                <h2 className="mt-1.5 text-base font-semibold text-slate-900">
                  <RichMathText text={q.question} />
                </h2>
                {q.tex && (
                  <div className="mt-2 rounded-lg border border-slate-200/80 bg-slate-50 px-4 py-2">
                    <MathBlock tex={q.tex} display className="text-sm" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const correct = optIdx === q.correctIndex;
                  let style = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                  if (hasPicked) {
                    if (correct) {
                      style = 'border-emerald-600 bg-emerald-50/70 text-emerald-950';
                    } else if (chosen) {
                      style = 'border-red-500 bg-red-50/70 text-red-950';
                    } else {
                      style = 'border-slate-200 bg-slate-50/40 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${style}`}
                    >
                      <span className="font-mono text-xs sm:text-sm sm:font-sans">
                        <RichMathText text={opt} />
                      </span>
                      {hasPicked && correct && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Correct</span>
                        </span>
                      )}
                      {hasPicked && chosen && !correct && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                          <XCircle className="h-4 w-4" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasPicked && (
                <div
                  className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${
                    isRight
                      ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                      : 'border-slate-200 bg-slate-50 text-slate-800'
                  }`}
                >
                  <span className="font-semibold">{isRight ? 'Correct: ' : 'Explanation: '}</span>
                  <RichMathText text={q.explanation} />
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
