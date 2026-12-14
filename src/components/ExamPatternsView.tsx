import React, { useMemo, useState } from 'react';
import { Check, Copy, FileText, PenTool, Play, Search } from 'lucide-react';
import { EXAM_PATTERNS, ExamPatternFamily } from '../data/examPatterns';
import { MathBlock } from './MathBlock';

interface ExamPatternsViewProps {
  onPracticeQuestion: (patternId: string, questionId: string) => void;
}

export const ExamPatternsView: React.FC<ExamPatternsViewProps> = ({
  onPracticeQuestion,
}) => {
  const [selectedPatternId, setSelectedPatternId] = useState<string>(EXAM_PATTERNS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPatterns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return EXAM_PATTERNS;
    return EXAM_PATTERNS.filter(
      (pat) =>
        pat.title.toLowerCase().includes(q) ||
        pat.howToRecognize.toLowerCase().includes(q) ||
        pat.questions.some(
          (qu) =>
            qu.title.toLowerCase().includes(q) ||
            qu.questionText.toLowerCase().includes(q) ||
            qu.matlabCode.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const activePattern: ExamPatternFamily =
    filteredPatterns.find((p) => p.id === selectedPatternId) ??
    filteredPatterns[0] ??
    EXAM_PATTERNS[0];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const totalQuestions = EXAM_PATTERNS.reduce((sum, p) => sum + p.questions.length, 0);

  return (
    <div className="space-y-8 pb-16">
      {/* Exam Strategy Header + Quick Question Finder */}
      <header className="border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-slate-500">
            Exam Classification Guide · 9 Question Families · {totalQuestions} Exact PDF Questions
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
            Same Template, Different Numbers
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
            All 92 slides condense into just 9 repeatable exam patterns. Memorize the shared MATLAB skeleton once, learn the exact lines that change, and check the Pen & Paper steps you write in your answer booklet.
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search a question (e.g. rod, sin, capacitor)..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </header>

      {/* Main Split Layout: Pattern Selector List + Active Family Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 9 Pattern Families */}
        <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-1.5">
          <div className="px-1 pb-1.5 text-xs font-semibold text-slate-500">
            Select Question Family ({filteredPatterns.length})
          </div>

          {filteredPatterns.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500">
              No pattern matches “{searchQuery}”.
            </div>
          ) : (
            filteredPatterns.map((pat) => {
              const isSelected = pat.id === activePattern.id;
              return (
                <button
                  key={pat.id}
                  type="button"
                  onClick={() => setSelectedPatternId(pat.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                    <span>
                      {pat.number} · {pat.unitTag}
                    </span>
                    <span className="font-mono tabular-nums">
                      {pat.questions.length} Qs
                    </span>
                  </div>
                  <div
                    className={`mt-1 text-sm font-semibold leading-snug ${
                      isSelected ? 'text-blue-950' : 'text-slate-900'
                    }`}
                  >
                    {pat.title}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500">{pat.slideRange}</div>
                </button>
              );
            })
          )}
        </aside>

        {/* Right: Active Pattern Blueprint + All Questions in Family */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-8">
          {/* Blueprint Card: Spot It + Shared Skeleton */}
          <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-4">
              <div className="text-xs font-medium text-slate-500">
                {activePattern.number} · {activePattern.unitTag} · {activePattern.slideRange}
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                {activePattern.title}
              </h2>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
                  <div className="text-xs font-semibold text-slate-700">
                    How to Spot It on the Exam Paper
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {activePattern.howToRecognize}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-blue-50/40 p-4">
                  <div className="text-xs font-semibold text-blue-900">
                    What Stays Same vs. What Changes
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                    {activePattern.coreIdea}
                  </p>
                </div>
              </div>

              {/* Shared MATLAB Skeleton */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-slate-700">
                    Shared MATLAB Template (Memorize This Skeleton)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(`tpl-${activePattern.id}`, activePattern.sharedTemplateCode)
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedId === `tpl-${activePattern.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Template</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-[13px] leading-relaxed text-slate-100 overflow-x-auto">
                  {activePattern.sharedTemplateCode}
                </pre>

                <ul className="mt-3 space-y-1.5">
                  {activePattern.changeableLineHints.map((hint, idx) => (
                    <li key={idx} className="text-xs leading-relaxed text-slate-600 flex gap-2">
                      <span className="font-mono font-semibold text-blue-700 shrink-0">
                        Rule {idx + 1}:
                      </span>
                      <span>{hint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Every Question in This Family */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-slate-900">
                All {activePattern.questions.length} Exam Questions in This Family
              </h3>
              <span className="text-xs text-slate-500">
                Pen & Paper steps + exact MATLAB code
              </span>
            </div>

            {activePattern.questions.map((q, qIdx) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
                  <div>
                    <div className="text-xs text-slate-500">
                      Question {qIdx + 1} of {activePattern.questions.length} · {q.slidePage}
                    </div>
                    <h4 className="mt-0.5 text-base font-semibold text-slate-900">{q.title}</h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => onPracticeQuestion(activePattern.id, q.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Drill This Code</span>
                  </button>
                </div>

                {/* Question Prompt + What Changes */}
                <div className="border-b border-slate-200 px-5 py-4 space-y-2 bg-white">
                  <p className="text-sm text-slate-800">{q.questionText}</p>
                  {q.questionTex && (
                    <div className="py-1">
                      <MathBlock tex={q.questionTex} display className="text-base" />
                    </div>
                  )}
                  <div className="rounded-lg border border-slate-200 bg-amber-50/50 px-3.5 py-2 text-xs text-amber-950">
                    <span className="font-semibold">What changed from the template: </span>
                    {q.whatChanges}
                  </div>
                </div>

                {/* Side-by-Side: Pen & Paper Solution vs MATLAB Code */}
                <div className="grid grid-cols-1 xl:grid-cols-12 divide-y xl:divide-y-0 xl:divide-x divide-slate-200">
                  {/* Left: Pen & Paper Exam Solution */}
                  <div className="xl:col-span-6 p-5 bg-slate-50/40 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <PenTool className="h-3.5 w-3.5 text-blue-700" />
                      <span>Write This on Pen & Paper (Exam Steps)</span>
                    </div>

                    <div className="space-y-2.5">
                      {q.penAndPaper.map((st, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5"
                        >
                          <div className="text-[11px] font-semibold text-slate-500">
                            {st.label}
                          </div>
                          <MathBlock tex={st.mathTex} display className="text-sm my-1" />
                        </div>
                      ))}
                    </div>

                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5">
                      <div className="text-[11px] font-semibold text-emerald-800">
                        Final Answer Box (Pen & Paper)
                      </div>
                      <MathBlock tex={q.finalPaperAnswerTex} display className="text-sm my-1" />
                    </div>
                  </div>

                  {/* Right: Exact MATLAB Code + Output */}
                  <div className="xl:col-span-6 p-5 bg-white flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                          <FileText className="h-3.5 w-3.5 text-blue-700" />
                          <span>Exact MATLAB Code to Write</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(q.id, q.matlabCode)}
                          className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedId === q.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-[12.5px] leading-relaxed text-slate-900 overflow-x-auto">
                        {q.matlabCode}
                      </pre>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold text-slate-500 mb-1">
                        Expected MATLAB Output
                      </div>
                      <pre className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 font-mono text-xs text-slate-800 whitespace-pre-wrap">
                        {q.matlabOutput}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};
