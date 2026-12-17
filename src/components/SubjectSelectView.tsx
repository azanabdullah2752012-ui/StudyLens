import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import type { LanguageCode, LearningProfile, Lesson } from '../types/learning';

interface SubjectSelectViewProps {
  lessons: Lesson[];
  profile: LearningProfile;
  language: LanguageCode;
  onSelectLesson: (lessonId: string) => void;
}

export const SubjectSelectView: React.FC<SubjectSelectViewProps> = ({
  lessons,
  profile,
  language,
  onSelectLesson,
}) => {
  const t = UI_STRINGS[language];

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#873D48]">
          {t.navSubjects}
        </p>
        <h2 className="mt-1 text-3xl font-semibold text-[#20242C]">
          {t.subjectsTitle}
        </h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#5A5852]">
          {t.subjectsSubtitle}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {lessons.map((lesson) => {
          const prog = profile.lessonProgress[lesson.id];
          const completed = prog?.completedConcepts.length ?? 0;
          const total = lesson.concepts.length;
          const isDone = completed >= total;

          return (
            <article
              key={lesson.id}
              className="flex flex-col justify-between rounded-xl border border-[#D8D0C3] bg-[#FFFEFA] p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                    {lesson.subject} · {lesson.gradeLevel}
                  </span>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 rounded border border-[#C5A46D] bg-[#F6F2E9] px-2.5 py-0.5 text-xs font-semibold text-[#20242C]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#873D48]" />
                      {t.completedBadge}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[#5A5852]">
                      <Clock className="h-3.5 w-3.5" />
                      {lesson.estimatedMinutes} min
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-xl font-semibold text-[#20242C]">
                  {lesson.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5852]">
                  {lesson.description}
                </p>

                <div className="mt-4 rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-3.5">
                  <p className="text-xs font-semibold text-[#20242C]">
                    Prerequisites
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[#5A5852]">
                    {lesson.prerequisites.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#D8D0C3] pt-4">
                <span className="text-xs font-medium text-[#5A5852]">
                  {completed} / {total} concepts
                </span>
                <button
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-4 py-2 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
                >
                  <BookOpen className="h-4 w-4" />
                  {completed > 0 && !isDone ? t.continueUnit : t.openUnit}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
