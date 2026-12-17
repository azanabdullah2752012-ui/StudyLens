import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Eye,
  SlidersHorizontal,
  Volume2,
  CheckCircle2,
} from 'lucide-react';
import type { LearningFormat, Lesson } from '../types/learning';
import { StackedFraction } from './FractionDisplay';

interface LandingPageProps {
  studentName: string;
  lessons: Lesson[];
  onSetStudentName: (name: string) => void;
  onStartAssessment: () => void;
  onOpenDashboard: () => void;
  onSelectLesson: (lessonId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  studentName,
  lessons,
  onSetStudentName,
  onStartAssessment,
  onOpenDashboard,
  onSelectLesson,
}) => {
  const [demoFormat, setDemoFormat] = useState<LearningFormat>('visual');
  const [demoScale, setDemoScale] = useState(2);
  const [nameInput, setNameInput] = useState(studentName || '');
  const [showAuthForm, setShowAuthForm] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onSetStudentName(trimmed);
    setShowAuthForm(false);
    onOpenDashboard();
  };

  return (
    <div className="space-y-20 pb-12">
      {/* 1. Editorial Hero */}
      <section className="border-b border-[#D8D0C3] pt-4 pb-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-6 lg:col-span-7">
            <p className="inline-block border-b border-[#C5A46D] pb-1 text-xs font-semibold uppercase tracking-widest text-[#873D48]">
              Adaptive Digital Classroom
            </p>
            <h1 className="text-4xl font-semibold leading-[1.12] text-[#20242C] sm:text-5xl lg:text-[3.25rem]">
              Teaching that adapts to how you actually understand.
            </h1>
            <p className="max-w-prose text-base leading-relaxed text-[#5A5852] sm:text-lg">
              StudyLens never permanently labels you as a single type of
              learner. It observes how you grasp concepts across text, visual
              diagrams, audio narration, and interactive models—then shifts its
              teaching method in real time while keeping academic standards
              unchanged.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartAssessment}
                className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-6 py-3 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
              >
                Start 5-Minute Assessment
                <ArrowRight className="h-4 w-4" />
              </button>

              {studentName ? (
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-5 py-3 text-sm font-semibold text-[#20242C] transition-colors hover:border-[#873D48]"
                >
                  Open Dashboard ({studentName})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAuthForm((s) => !s)}
                  className="rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-5 py-3 text-sm font-semibold text-[#20242C] transition-colors hover:border-[#873D48]"
                >
                  Sign Up / Continue Locally
                </button>
              )}
            </div>

            {showAuthForm && (
              <form
                onSubmit={handleAuthSubmit}
                className="mt-4 flex flex-wrap items-end gap-3 border-t border-[#D8D0C3] pt-4"
              >
                <div>
                  <label
                    htmlFor="student-name-input"
                    className="block text-xs font-semibold text-[#20242C]"
                  >
                    Your Name (saved locally, no password needed)
                  </label>
                  <input
                    id="student-name-input"
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Alex Rivera"
                    className="mt-1.5 w-64 rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-3 py-2 text-sm text-[#20242C] focus:border-[#873D48]"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-[#20242C] px-4 py-2 text-sm font-semibold text-[#FFFEFA] hover:bg-[#873D48]"
                >
                  Enter Classroom
                </button>
              </form>
            )}
          </div>

          {/* Right Editorial Principles Column (unboxed, typographic) */}
          <div className="space-y-5 border-l-2 border-[#C5A46D] pl-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                01 · No Permanent Labels
              </p>
              <p className="mt-1 text-sm text-[#5A5852]">
                Your initial assessment is an estimate, not a diagnosis.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                02 · Evidence-Driven Adaptation
              </p>
              <p className="mt-1 text-sm text-[#5A5852]">
                Explanations shift when comprehension or clarity drops, and
                explain why.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                03 · Consistent Rigor
              </p>
              <p className="mt-1 text-sm text-[#5A5852]">
                Every representation teaches the exact same learning objective.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Live Format Demonstration */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#873D48]">
              How StudyLens Teaches
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#20242C] sm:text-3xl">
              One concept, four ways to understand it.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Preview teaching formats"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: 'visual', label: 'Visual', icon: <Eye className="h-4 w-4" /> },
                {
                  id: 'interactive',
                  label: 'Interactive',
                  icon: <SlidersHorizontal className="h-4 w-4" />,
                },
                {
                  id: 'text',
                  label: 'Structured Text',
                  icon: <BookOpen className="h-4 w-4" />,
                },
                {
                  id: 'audio',
                  label: 'Audio',
                  icon: <Volume2 className="h-4 w-4" />,
                },
              ] as { id: LearningFormat; label: string; icon: React.ReactNode }[]
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={demoFormat === tab.id}
                type="button"
                onClick={() => setDemoFormat(tab.id)}
                className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  demoFormat === tab.id
                    ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                    : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852] hover:border-[#873D48] hover:text-[#20242C]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#716F69]">
            Live Preview · Equivalent Fractions (
            <span className="text-[#873D48]">Same Objective</span>)
          </p>

          {demoFormat === 'visual' && (
            <div className="mt-5 grid gap-8 md:grid-cols-2 md:items-center">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <StackedFraction numerator="1" denominator="2" />
                  <span className="text-lg text-[#5A5852]">=</span>
                  <StackedFraction numerator="2" denominator="4" />
                </div>
                <p className="max-w-prose text-sm leading-relaxed text-[#5A5852]">
                  Splitting each half into two smaller parts doubles both the
                  shaded pieces and the total pieces—the shaded area stays
                  identical.
                </p>
              </div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5 rounded-md border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
                  <div className="flex h-10 items-center justify-center rounded bg-[#873D48] text-xs font-semibold text-[#FFFEFA]">
                    1/2
                  </div>
                  <div className="h-10 rounded bg-[#FFFEFA]" />
                </div>
                <div className="grid grid-cols-4 gap-1.5 rounded-md border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`flex h-10 items-center justify-center rounded text-xs font-semibold ${
                        n <= 2
                          ? 'bg-[#873D48] text-[#FFFEFA]'
                          : 'bg-[#FFFEFA] text-[#5A5852]'
                      }`}
                    >
                      1/4
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {demoFormat === 'interactive' && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#20242C]">
                  Multiply numerator and denominator of <strong>1/2</strong> by{' '}
                  <strong className="text-[#873D48]">×{demoScale}</strong> to
                  get{' '}
                  <strong className="text-[#873D48]">
                    {demoScale}/{demoScale * 2}
                  </strong>
                  .
                </p>
                <input
                  type="range"
                  aria-label="Scale factor for equivalent fraction preview"
                  min={1}
                  max={4}
                  step={1}
                  value={demoScale}
                  onChange={(e) => setDemoScale(Number(e.target.value))}
                  className="w-44 accent-[#873D48]"
                />
              </div>
              <div
                className="grid gap-1 rounded-md border border-[#D8D0C3] bg-[#E7E0D3] p-1.5"
                style={{
                  gridTemplateColumns: `repeat(${demoScale * 2}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: demoScale * 2 }, (_, i) => i + 1).map(
                  (n) => (
                    <div
                      key={n}
                      className={`flex h-10 items-center justify-center rounded text-xs font-semibold ${
                        n <= demoScale
                          ? 'bg-[#873D48] text-[#FFFEFA]'
                          : 'bg-[#FFFEFA] text-[#5A5852]'
                      }`}
                    >
                      1/{demoScale * 2}
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {demoFormat === 'text' && (
            <div className="mt-5 max-w-prose space-y-3 text-sm leading-relaxed text-[#20242C]">
              <p>
                <strong>Rule:</strong> Multiplying both the numerator and
                denominator by the same nonzero number <em>k</em> is equivalent
                to multiplying the fraction by <em>k/k = 1</em>.
              </p>
              <p className="text-[#5A5852]">
                Example: (1 × 2) / (2 × 2) = 2/4. Because the multiplier is 1
                in disguise, the value never changes.
              </p>
            </div>
          )}

          {demoFormat === 'audio' && (
            <div className="mt-5 max-w-prose space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                Spoken Walkthrough Sample
              </p>
              <p className="text-sm leading-relaxed text-[#20242C]">
                &ldquo;Imagine cutting a sandwich in half and eating one piece.
                Now cut each half in half again—you now have four quarters, and
                your share is two of them. The numbers changed from one-half to
                two-fourths, but you still have the exact same sandwich.&rdquo;
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Subject & Course Discovery (Clean Editorial Rows) */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#873D48]">
            Curriculum
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#20242C] sm:text-3xl">
            Available Courses
          </h2>
        </div>

        <div className="divide-y divide-[#D8D0C3] border-y border-[#D8D0C3]">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="flex flex-wrap items-center justify-between gap-4 py-6"
            >
              <div className="max-w-xl space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                  {lesson.subject} · {lesson.gradeLevel} ·{' '}
                  {lesson.concepts.length} concepts
                </p>
                <h3 className="text-xl font-semibold text-[#20242C]">
                  {lesson.title}
                </h3>
                <p className="text-sm text-[#5A5852]">{lesson.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectLesson(lesson.id)}
                className="inline-flex items-center gap-2 rounded-md border border-[#873D48] bg-[#FFFEFA] px-4 py-2 text-sm font-semibold text-[#873D48] transition-colors hover:bg-[#873D48] hover:text-[#FFFEFA]"
              >
                Explore Course <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Editorial Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D8D0C3] pt-8 text-xs text-[#716F69]">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#C5A46D]" />
          <span>
            StudyLens · Accessible, Adaptive Education (Ryze Hacks 2026)
          </span>
        </div>
        <span>Local-first persistence · No account required</span>
      </footer>
    </div>
  );
};
