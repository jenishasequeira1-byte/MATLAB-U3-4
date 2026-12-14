import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EXAM_PATTERNS, ExamPatternFamily, ExamQuestionItem } from '../data/examPatterns';
import { MathBlock } from './MathBlock';

type DrillMode = 'blanks' | 'scratch' | 'paper';

interface CodeTrainerViewProps {
  initialPatternId?: string;
  initialQuestionId?: string;
}

const STORAGE_DRILLED_KEY = 'engmath_drilled_questions_v1';

function normalizeMatlab(str: string): string {
  return str
    .replace(/%.*$/gm, '') // ignore comments
    .replace(/\s+/g, '')
    .replace(/;+$/gm, '')
    .toLowerCase();
}

export const CodeTrainerView: React.FC<CodeTrainerViewProps> = ({
  initialPatternId,
  initialQuestionId,
}) => {
  const allFlat = useMemo(() => {
    const items: { pattern: ExamPatternFamily; question: ExamQuestionItem }[] = [];
    EXAM_PATTERNS.forEach((p) => {
      p.questions.forEach((q) => {
        items.push({ pattern: p, question: q });
      });
    });
    return items;
  }, []);

  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(() => {
    if (initialQuestionId && allFlat.some((x) => x.question.id === initialQuestionId)) {
      return initialQuestionId;
    }
    if (initialPatternId) {
      const firstInPat = allFlat.find((x) => x.pattern.id === initialPatternId);
      if (firstInPat) return firstInPat.question.id;
    }
    return allFlat[0].question.id;
  });

  useEffect(() => {
    if (initialQuestionId && allFlat.some((x) => x.question.id === initialQuestionId)) {
      setSelectedQuestionId(initialQuestionId);
    }
  }, [initialQuestionId, allFlat]);

  const [mode, setMode] = useState<DrillMode>('blanks');
  const [blankValues, setBlankValues] = useState<Record<string, string>>({});
  const [blanksChecked, setBlanksChecked] = useState(false);
  const [showHints, setShowHints] = useState(false);

  const [scratchText, setScratchText] = useState('');
  const [scratchChecked, setScratchChecked] = useState(false);
  const [revealAnswer, setRevealAnswer] = useState(false);

  const [revealedPaperSteps, setRevealedPaperSteps] = useState(1);

  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_DRILLED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DRILLED_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  const currentIdx = allFlat.findIndex((x) => x.question.id === selectedQuestionId);
  const activeEntry = allFlat[currentIdx >= 0 ? currentIdx : 0];
  const { pattern, question } = activeEntry;

  const resetDrillState = () => {
    setBlankValues({});
    setBlanksChecked(false);
    setShowHints(false);
    setScratchText('');
    setScratchChecked(false);
    setRevealAnswer(false);
    setRevealedPaperSteps(1);
  };

  const selectQuestion = (qId: string) => {
    setSelectedQuestionId(qId);
    resetDrillState();
  };

  const markMastered = (qId: string) => {
    setMasteredIds((prev) => (prev.includes(qId) ? prev : [...prev, qId]));
  };

  // Evaluate fill-in-the-blank answers
  const blankResults = useMemo(() => {
    return question.blanks.map((b) => {
      const userVal = normalizeMatlab(blankValues[b.id] ?? '');
      const validSet = [b.answer, ...(b.acceptedAnswers ?? [])].map(normalizeMatlab);
      const isMatch = userVal.length > 0 && validSet.includes(userVal);
      return { id: b.id, isMatch };
    });
  }, [question.blanks, blankValues]);

  const allBlanksCorrect =
    blankResults.length > 0 && blankResults.every((r) => r.isMatch);

  // Evaluate scratch code line-by-line against model code
  const scratchLineChecks = useMemo(() => {
    const modelLines = question.matlabCode
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !l.startsWith('%'));
    const userNorm = normalizeMatlab(scratchText);

    return modelLines.map((line) => {
      const cleanLine = normalizeMatlab(line);
      const present = cleanLine.length > 0 && userNorm.includes(cleanLine);
      return { line, present };
    });
  }, [question.matlabCode, scratchText]);

  const scratchScore = scratchLineChecks.filter((l) => l.present).length;
  const scratchTotal = scratchLineChecks.length;

  const handleCheckBlanks = () => {
    setBlanksChecked(true);
    if (allBlanksCorrect) {
      markMastered(question.id);
    }
  };

  const handleCheckScratch = () => {
    setScratchChecked(true);
    if (scratchScore === scratchTotal && scratchTotal > 0) {
      markMastered(question.id);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <header className="border-b border-slate-200 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-slate-500">
            Active Recall Trainer · All {allFlat.length} Exam Questions
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
            MATLAB & Pen-Paper Code Trainer
          </h1>
          <p className="mt-2 text-[15px] text-slate-600 max-w-2xl">
            Practice writing the exact exam lines from memory—first by filling the changing lines, then by writing the full script from scratch, and checking your handwritten math steps.
          </p>
        </div>

        <div className="text-right">
          <div className="text-xs text-slate-500">Questions Practiced</div>
          <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {masteredIds.length} / {allFlat.length}
          </div>
        </div>
      </header>

      {/* Selector Bar: Pick Pattern & Question */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="w-full sm:w-auto">
            <label htmlFor="trainer-pat" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Question Family
            </label>
            <select
              id="trainer-pat"
              value={pattern.id}
              onChange={(e) => {
                const pat = EXAM_PATTERNS.find((p) => p.id === e.target.value);
                if (pat && pat.questions[0]) selectQuestion(pat.questions[0].id);
              }}
              className="w-full sm:w-64 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {EXAM_PATTERNS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.number}: {p.title}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full sm:w-auto flex-1 min-w-[220px]">
            <label htmlFor="trainer-q" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Specific Exam Question ({question.slidePage})
            </label>
            <select
              id="trainer-q"
              value={question.id}
              onChange={(e) => selectQuestion(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {pattern.questions.map((q) => (
                <option key={q.id} value={q.id}>
                  {masteredIds.includes(q.id) ? '✓ ' : ''}
                  {q.title} ({q.slidePage})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start md:self-end shrink-0">
          {(
            [
              { id: 'blanks', label: '1. Fill Blanks' },
              { id: 'scratch', label: '2. Write From Scratch' },
              { id: 'paper', label: '3. Pen & Paper Steps' },
            ] as { id: DrillMode; label: string }[]
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === m.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Exam Question Prompt Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {pattern.number} · {pattern.title} · {question.slidePage}
          </span>
          {masteredIds.includes(question.id) && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Practiced</span>
            </span>
          )}
        </div>

        <h2 className="font-display text-xl font-bold text-slate-900">
          {question.questionText}
        </h2>
        {question.questionTex && (
          <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-4 py-2.5">
            <MathBlock tex={question.questionTex} display className="text-base" />
          </div>
        )}
      </section>

      {/* Mode 1: Fill the Blanks */}
      {mode === 'blanks' && (
        <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Complete the Key Exam Lines
              </h3>
              <p className="text-xs text-slate-500">
                Type the missing MATLAB expressions (spaces are ignored when checking).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHints((h) => !h)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>{showHints ? 'Hide Hints' : 'Show Hints'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const filled: Record<string, string> = {};
                  question.blanks.forEach((b) => {
                    filled[b.id] = b.answer;
                  });
                  setBlankValues(filled);
                  setBlanksChecked(true);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Fill Answers</span>
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {question.blanks.map((b, idx) => {
              const res = blankResults[idx];
              const borderClass = !blanksChecked
                ? 'border-slate-300 focus:border-blue-600'
                : res.isMatch
                  ? 'border-emerald-600 bg-emerald-50/50'
                  : 'border-red-500 bg-red-50/40';

              return (
                <div
                  key={b.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-slate-900">
                    <span className="text-slate-400 text-xs mr-1">#{idx + 1}</span>
                    <span>{b.before}</span>
                    <input
                      type="text"
                      value={blankValues[b.id] ?? ''}
                      onChange={(e) => {
                        setBlanksChecked(false);
                        setBlankValues((prev) => ({ ...prev, [b.id]: e.target.value }));
                      }}
                      placeholder="type MATLAB code..."
                      className={`min-w-[200px] flex-1 max-w-md rounded-md border bg-white px-3 py-1.5 font-mono text-sm text-blue-900 focus:outline-none ${borderClass}`}
                    />
                    {b.after && <span>{b.after}</span>}
                  </div>

                  {showHints && (
                    <div className="text-xs text-slate-600">
                      <span className="font-semibold text-slate-700">Hint: </span>
                      {b.hint}
                    </div>
                  )}

                  {blanksChecked && (
                    <div className="flex items-center gap-2 text-xs">
                      {res.isMatch ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Correct</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Expected:</span>
                          <code className="rounded bg-white px-2 py-0.5 font-mono text-slate-900 border border-slate-200">
                            {b.answer}
                          </code>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheckBlanks}
                  className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Check Code
                </button>
                <button
                  type="button"
                  onClick={resetDrillState}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>

              {blanksChecked && (
                <div className="text-xs font-semibold">
                  {allBlanksCorrect ? (
                    <span className="text-emerald-700">
                      All blanks correct — ready for Mode 2 (Write From Scratch)!
                    </span>
                  ) : (
                    <span className="text-slate-600">
                      {blankResults.filter((r) => r.isMatch).length} / {blankResults.length} lines matched
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Mode 2: Write From Scratch */}
      {mode === 'scratch' && (
        <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Write the Complete MATLAB Program From Memory
              </h3>
              <p className="text-xs text-slate-500">
                Type your script below, then check every required line against the exam answer key.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRevealAnswer((r) => !r)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
            >
              {revealAnswer ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{revealAnswer ? 'Hide Model Answer' : 'Reveal Model Answer'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="lg:col-span-7 p-5 space-y-4">
              <textarea
                value={scratchText}
                onChange={(e) => {
                  setScratchChecked(false);
                  setScratchText(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const el = e.currentTarget;
                    const start = el.selectionStart;
                    const end = el.selectionEnd;
                    const next =
                      scratchText.substring(0, start) + '    ' + scratchText.substring(end);
                    setScratchText(next);
                    requestAnimationFrame(() => {
                      el.selectionStart = el.selectionEnd = start + 4;
                    });
                  }
                }}
                rows={12}
                spellCheck={false}
                placeholder={`% Write MATLAB code for: ${question.title}\nsyms ...`}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-4 font-mono text-[13px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCheckScratch}
                    className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Check Against Answer Key
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setScratchText('');
                      setScratchChecked(false);
                    }}
                    className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Clear
                  </button>
                </div>

                {scratchChecked && (
                  <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                    {scratchScore} / {scratchTotal} required lines matched
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-slate-50/40 space-y-4">
              {scratchChecked && (
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-2">
                    Line-by-Line Verification
                  </div>
                  <div className="space-y-1.5">
                    {scratchLineChecks.map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between gap-2 rounded-md border px-3 py-1.5 font-mono text-xs ${
                          item.present
                            ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                            : 'border-red-200 bg-red-50/60 text-red-950'
                        }`}
                      >
                        <span className="truncate">{item.line}</span>
                        <span className="shrink-0 font-sans font-semibold text-[11px]">
                          {item.present ? 'Matched' : 'Missing'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {revealAnswer ? (
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-1.5">
                    Exact Model MATLAB Code
                  </div>
                  <pre className="rounded-lg border border-slate-200 bg-white p-4 font-mono text-xs leading-relaxed text-slate-900 overflow-x-auto">
                    {question.matlabCode}
                  </pre>
                  <div className="mt-2 text-xs text-slate-500">
                    Output: <code className="font-mono text-slate-800">{question.matlabOutput}</code>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
                  <div className="font-semibold text-slate-900 mb-1">Exam Tip</div>
                  Try writing all {scratchTotal} lines without peeking first. Comments (%) and extra spaces are ignored when checking, so focus on exact MATLAB commands and symbols.
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Mode 3: Pen & Paper Step-by-Step Reveal */}
      {mode === 'paper' && (
        <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Pen & Paper Derivation Check (Reveal One Step at a Time)
              </h3>
              <p className="text-xs text-slate-500">
                Work through the math on paper first, then reveal each step to check your derivation.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setRevealedPaperSteps((s) =>
                    Math.min(question.penAndPaper.length + 1, s + 1)
                  )
                }
                disabled={revealedPaperSteps > question.penAndPaper.length}
                className="rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                Reveal Next Step
              </button>
              <button
                type="button"
                onClick={() => setRevealedPaperSteps(1)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="p-6 space-y-3">
            {question.penAndPaper.slice(0, revealedPaperSteps).map((st, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3"
              >
                <div className="text-xs font-semibold text-slate-500">{st.label}</div>
                <MathBlock tex={st.mathTex} display className="text-base my-1" />
              </div>
            ))}

            {revealedPaperSteps > question.penAndPaper.length && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3">
                <div className="text-xs font-semibold text-emerald-800">
                  Final Boxed Answer (Write on Exam Sheet)
                </div>
                <MathBlock tex={question.finalPaperAnswerTex} display className="text-base my-1" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Prev / Next Question Navigation */}
      <footer className="flex items-center justify-between border-t border-slate-200 pt-6">
        <button
          type="button"
          onClick={() => {
            if (currentIdx > 0) selectQuestion(allFlat[currentIdx - 1].question.id);
          }}
          disabled={currentIdx <= 0}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Previous Question</span>
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Question {currentIdx + 1} of {allFlat.length}
        </span>

        <button
          type="button"
          onClick={() => {
            if (currentIdx < allFlat.length - 1)
              selectQuestion(allFlat[currentIdx + 1].question.id);
          }}
          disabled={currentIdx >= allFlat.length - 1}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          <span>Next Question</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </footer>
    </div>
  );
};
