import React from 'react';
import { Award, BookOpen, CheckCircle2 } from 'lucide-react';
import { FORMAT_LABELS } from '../engine/adaptiveEngine';
import { UI_STRINGS } from '../data/i18n';
import type {
  LanguageCode,
  LearningFormat,
  LearningProfile,
  Lesson,
} from '../types/learning';

interface ProgressRevisionViewProps {
  lessons: Lesson[];
  profile: LearningProfile;
  language: LanguageCode;
  onOpenLesson: (lessonId: string) => void;
}

export const ProgressRevisionView: React.FC<ProgressRevisionViewProps> = ({
  lessons,
  profile,
  language,
  onOpenLesson,
}) => {
  const t = UI_STRINGS[language];
  const formats: LearningFormat[] = ['text', 'visual', 'audio', 'interactive'];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-xl border border-[#D8D0C3] bg-[#FFFEFA] p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#873D48]">
          {t.navProgress}
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-[#20242C] sm:text-3xl">
          {t.progressTitle}
        </h2>

        {/* Format Performance Breakdown */}
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {formats.map((fmt) => {
            const st = profile.formatStats[fmt];
            const accuracy =
              st.attempts > 0
                ? Math.round((st.correct / st.attempts) * 100)
                : null;
            return (
              <div
                key={fmt}
                className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-4"
              >
                <p className="text-xs font-semibold text-[#873D48]">
                  {FORMAT_LABELS[fmt]}
                </p>
                <p className="mt-1 text-xl font-semibold text-[#20242C]">
                  {accuracy !== null ? `${accuracy}%` : '—'}
                </p>
                <p className="text-xs text-[#5A5852]">
                  {st.attempts} check{st.attempts === 1 ? '' : 's'}
                </p>
              </div>
            );
          })}
        </div>

        {/* Unit Progress & Revision Summaries */}
        <div className="mt-8 space-y-4">
          <h3 className="flex items-center gap-2 text-base font-semibold text-[#20242C]">
            <Award className="h-5 w-5 text-[#C5A46D]" />
            {t.revisionTitle}
          </h3>

          {lessons.map((lesson) => {
            const prog = profile.lessonProgress[lesson.id];
            const completedIds = prog?.completedConcepts ?? [];
            const masteredIds = prog?.masteredConcepts ?? [];

            return (
              <div
                key={lesson.id}
                className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-editorial text-lg font-semibold text-[#20242C]">
                      {lesson.title}
                    </h4>
                    <p className="text-xs text-[#5A5852]">
                      {completedIds.length} / {lesson.concepts.length} concepts
                      completed · {masteredIds.length} mastered
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#873D48] px-3.5 py-2 text-xs font-semibold text-[#FFFEFA] hover:bg-[#6F303A]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Practice / Review
                  </button>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[#D8D0C3] pt-3">
                  {lesson.concepts.map((c) => {
                    const isDone = completedIds.includes(c.id);
                    return (
                      <li
                        key={c.id}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isDone ? 'text-[#873D48]' : 'text-[#D8D0C3]'
                          }`}
                        />
                        <div>
                          <span className="font-medium text-[#20242C]">
                            {c.title}:
                          </span>{' '}
                          <span className="text-[#5A5852]">
                            {c.revisionSummary}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
