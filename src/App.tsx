import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { LESSONS, MODULES } from './data/curriculum';
import { LessonView } from './components/LessonView';
import { SimulationsGalleryView } from './components/SimulationsGalleryView';
import { CommandRefView } from './components/CommandRefView';
import { PracticeQuizView } from './components/PracticeQuizView';
import { ExamPatternsView } from './components/ExamPatternsView';
import { CodeTrainerView } from './components/CodeTrainerView';

type ActiveTab = 'patterns' | 'trainer' | 'curriculum' | 'reference' | 'quiz';

const STORAGE_COMPLETED_KEY = 'engmath_completed_lessons_v1';
const STORAGE_CURRENT_KEY = 'engmath_current_lesson_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('patterns');
  const [curriculumSubView, setCurriculumSubView] = useState<'lessons' | 'simulations'>('lessons');
  const [drillTarget, setDrillTarget] = useState<{
    patternId?: string;
    questionId?: string;
  }>({});

  const [currentLessonId, setCurrentLessonId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CURRENT_KEY);
      if (saved && LESSONS.some((l) => l.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return LESSONS[0].id;
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    MODULES.forEach((m) => {
      initial[m.id] = true;
    });
    return initial;
  });

  const [mobileSyllabusOpen, setMobileSyllabusOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURRENT_KEY, currentLessonId);
    } catch {
      // ignore
    }
  }, [currentLessonId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  const currentIndex = useMemo(
    () => LESSONS.findIndex((l) => l.id === currentLessonId),
    [currentLessonId]
  );
  const currentLesson = LESSONS[currentIndex >= 0 ? currentIndex : 0];
  const currentModule =
    MODULES.find((m) => m.id === currentLesson.moduleId) ?? MODULES[0];

  const handleSelectLesson = (id: string) => {
    setCurrentLessonId(id);
    setCurriculumSubView('lessons');
    setActiveTab('curriculum');
    setMobileSyllabusOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const handlePracticeQuestion = (patternId: string, questionId: string) => {
    setDrillTarget({ patternId, questionId });
    setActiveTab('trainer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completionPct = Math.round((completedIds.length / LESSONS.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('patterns');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            EngMath Studio
          </button>

          {/* Zone 2: 5 Single-line Text Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {(
              [
                { id: 'patterns', label: 'Exam Patterns' },
                { id: 'trainer', label: 'Code Trainer' },
                { id: 'curriculum', label: 'Full Lessons' },
                { id: 'reference', label: 'Reference' },
                { id: 'quiz', label: 'Quiz' },
              ] as { id: ActiveTab; label: string }[]
            ).map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-blue-700 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('trainer');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Practice Code Drill
            </button>
          </div>
        </div>

        {/* Mobile Tab Row */}
        <div className="flex md:hidden items-center justify-between gap-2 border-t border-slate-100 px-4 py-2 overflow-x-auto">
          {(
            [
              { id: 'patterns', label: 'Patterns' },
              { id: 'trainer', label: 'Code Trainer' },
              { id: 'curriculum', label: 'Lessons' },
              { id: 'reference', label: 'Reference' },
              { id: 'quiz', label: 'Quiz' },
            ] as { id: ActiveTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-800 font-semibold'
                  : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 pt-8">
        {activeTab === 'patterns' && (
          <ExamPatternsView onPracticeQuestion={handlePracticeQuestion} />
        )}

        {activeTab === 'trainer' && (
          <CodeTrainerView
            initialPatternId={drillTarget.patternId}
            initialQuestionId={drillTarget.questionId}
          />
        )}

        {activeTab === 'curriculum' && (
          <div className="space-y-6">
            {/* Sub-switch between Guided Lessons & Interactive Simulations */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Deep-Dive Course & Visual Labs · Pages 1–92
                </div>
                <div className="text-sm font-semibold text-slate-900 mt-0.5">
                  Switch between step-by-step lessons or standalone math simulations
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                <button
                  type="button"
                  onClick={() => setCurriculumSubView('lessons')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    curriculumSubView === 'lessons'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  16 Guided Lessons
                </button>
                <button
                  type="button"
                  onClick={() => setCurriculumSubView('simulations')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    curriculumSubView === 'simulations'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  6 Interactive Simulations
                </button>
              </div>
            </div>

            {curriculumSubView === 'simulations' ? (
              <SimulationsGalleryView />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Mobile Syllabus Trigger */}
                <div className="lg:hidden">
                  <button
                    type="button"
                    onClick={() => setMobileSyllabusOpen((o) => !o)}
                    className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-blue-700" />
                      <span>
                        Course Syllabus · Lesson {currentLesson.number} of {LESSONS.length}
                      </span>
                    </span>
                    {mobileSyllabusOpen ? (
                      <X className="h-4 w-4 text-slate-500" />
                    ) : (
                      <Menu className="h-4 w-4 text-slate-500" />
                    )}
                  </button>
                </div>

                {/* Left Syllabus Sidebar */}
                <aside
                  className={`lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 rounded-xl border border-slate-200 bg-white overflow-hidden ${
                    mobileSyllabusOpen ? 'block' : 'hidden lg:block'
                  }`}
                >
                  <div className="border-b border-slate-200 bg-slate-50/70 p-4">
                    <div className="text-xs font-semibold text-slate-800">
                      Engineering Mathematics-I · MATLAB
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      Units 3 & 4 · Pages 1–92
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5 tabular-nums">
                        <span>Course Progress</span>
                        <span className="font-mono font-semibold text-slate-900">
                          {completedIds.length}/{LESSONS.length} ({completionPct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-blue-700 transition-all duration-200"
                          style={{ width: `${completionPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="max-h-[calc(100vh-14rem)] overflow-y-auto divide-y divide-slate-100">
                    {MODULES.map((mod) => {
                      const modLessons = LESSONS.filter((l) => l.moduleId === mod.id);
                      const isOpen = expandedModules[mod.id];

                      return (
                        <div key={mod.id}>
                          <button
                            type="button"
                            onClick={() => toggleModule(mod.id)}
                            className="w-full flex items-start justify-between gap-2 px-4 py-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                          >
                            <div>
                              <div className="text-[11px] font-medium text-slate-500">
                                {mod.number} · {mod.slideRange}
                              </div>
                              <div className="text-xs font-semibold text-slate-900 mt-0.5">
                                {mod.title}
                              </div>
                            </div>
                            {isOpen ? (
                              <ChevronDown className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                            )}
                          </button>

                          {isOpen && (
                            <div className="pb-2 px-2 space-y-0.5">
                              {modLessons.map((les) => {
                                const isActive = les.id === currentLesson.id;
                                const done = completedIds.includes(les.id);
                                return (
                                  <button
                                    key={les.id}
                                    type="button"
                                    onClick={() => handleSelectLesson(les.id)}
                                    className={`w-full flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                                      isActive
                                        ? 'bg-blue-50 text-blue-900'
                                        : 'text-slate-700 hover:bg-slate-50'
                                    }`}
                                  >
                                    <span
                                      className={`mt-0.5 font-mono text-[11px] tabular-nums shrink-0 ${
                                        isActive ? 'font-semibold text-blue-700' : 'text-slate-400'
                                      }`}
                                    >
                                      {les.number}
                                    </span>
                                    <span className="flex-1 text-xs leading-snug font-medium">
                                      {les.title}
                                    </span>
                                    {done && (
                                      <CheckCircle2
                                        className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5"
                                        aria-label="Lesson completed"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </aside>

                {/* Right Main Lesson Content */}
                <div className="lg:col-span-8 xl:col-span-9">
                  <LessonView
                    lesson={currentLesson}
                    moduleInfo={currentModule}
                    isCompleted={completedIds.includes(currentLesson.id)}
                    hasPrev={currentIndex > 0}
                    hasNext={currentIndex < LESSONS.length - 1}
                    onToggleComplete={handleToggleComplete}
                    onPrev={() => {
                      if (currentIndex > 0) handleSelectLesson(LESSONS[currentIndex - 1].id);
                    }}
                    onNext={() => {
                      if (currentIndex < LESSONS.length - 1)
                        handleSelectLesson(LESSONS[currentIndex + 1].id);
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'reference' && <CommandRefView />}
        {activeTab === 'quiz' && <PracticeQuizView />}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-5 text-xs text-slate-500">
          <span>EngMath Studio · Engineering Mathematics-I MATLAB (Units 3 & 4)</span>
          <span>9 Exam Pattern Families · 34 Exact Questions · Pen & Paper + MATLAB Drill</span>
        </div>
      </footer>
    </div>
  );
}
