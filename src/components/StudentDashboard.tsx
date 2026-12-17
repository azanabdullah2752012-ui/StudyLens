import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { FORMAT_LABELS, getRecommendedFormats } from '../engine/adaptiveEngine';
import type { LearningProfile, Lesson } from '../types/learning';

interface StudentDashboardProps {
  profile: LearningProfile;
  lessons: Lesson[];
  activeLessonId: string;
  onResumeLesson: (lessonId: string, conceptId?: string) => void;
  onOpenSubjects: () => void;
  onOpenAssessment: () => void;
  onOpenProfile: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  profile,
  lessons,
  activeLessonId,
  onResumeLesson,
  onOpenSubjects,
  onOpenAssessment,
  onOpenProfile,
}) => {
  const requestedLesson =
    lessons.find((l) => l.id === activeLessonId) ?? lessons[0];
  const isLessonComplete = (l: Lesson) =>
    (profile.lessonProgress[l.id]?.completedConcepts.length ?? 0) >=
    l.concepts.length;
  const firstIncompleteLesson = lessons.find((l) => !isLessonComplete(l));
  const activeLesson =
    isLessonComplete(requestedLesson) && firstIncompleteLesson
      ? firstIncompleteLesson
      : requestedLesson;
  const allUnitsCompleted = !firstIncompleteLesson;

  const activeProgress = profile.lessonProgress[activeLesson.id];
  const completedCount = activeProgress?.completedConcepts.length ?? 0;
  const totalConcepts = activeLesson.concepts.length;
  const currentConcept =
    activeLesson.concepts[
      Math.min(activeProgress?.currentConceptIndex ?? 0, totalConcepts - 1)
    ];

  const orderedFormats = getRecommendedFormats(
    profile.weights,
    profile.formatStats
  );
  const leadFormat = orderedFormats[0];
  const secondaryFormat = orderedFormats[1];

  // Unmastered concepts for Recommended Revision
  const revisionCandidates = lessons.flatMap((lesson) => {
    const mastered = profile.lessonProgress[lesson.id]?.masteredConcepts ?? [];
    return lesson.concepts
      .filter((c) => !mastered.includes(c.id))
      .map((c) => ({ lesson, concept: c }));
  });

  // Courses with full mastery earned
  const masteredCourses = lessons.filter((lesson) => {
    const mastered = profile.lessonProgress[lesson.id]?.masteredConcepts ?? [];
    return mastered.length >= lesson.concepts.length;
  });

  return (
    <div className="mx-auto max-w-4xl space-y-12 pb-10">
      {/* Greeting & Profile Lead */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D8D0C3] pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#873D48]">
            Student Workspace
          </p>
          <h1 className="mt-1 text-3xl font-semibold text-[#20242C] sm:text-4xl">
            {profile.studentName
              ? `Welcome back, ${profile.studentName}`
              : 'Your Learning Workspace'}
          </h1>
          <p className="mt-1.5 text-sm text-[#5A5852]">
            Current adaptive pairing:{' '}
            <strong className="text-[#20242C]">
              {FORMAT_LABELS[leadFormat]}
            </strong>{' '}
            +{' '}
            <strong className="text-[#20242C]">
              {FORMAT_LABELS[secondaryFormat]}
            </strong>
            .{' '}
            <button
              type="button"
              onClick={onOpenProfile}
              className="font-semibold text-[#873D48] hover:underline"
            >
              Adjust preferences
            </button>
          </p>
        </div>

        {!profile.assessmentCompleted && (
          <button
            type="button"
            onClick={onOpenAssessment}
            className="inline-flex items-center gap-2 rounded-md border border-[#873D48] bg-[#FFFEFA] px-4 py-2 text-xs font-semibold text-[#873D48] hover:bg-[#873D48] hover:text-[#FFFEFA]"
          >
            <Compass className="h-4 w-4" />
            Take 5-Min Assessment
          </button>
        )}
      </header>

      {/* 1. Primary Focus: Continue Learning */}
      <section className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              {allUnitsCompleted ? 'All Units Completed' : 'Continue Learning'} ·{' '}
              {activeLesson.subject}
            </p>
            <h2 className="text-2xl font-semibold text-[#20242C]">
              {activeLesson.title}
            </h2>
            <p className="text-sm text-[#5A5852]">
              {allUnitsCompleted ? (
                'You have completed every concept across all units. Select any unit to review.'
              ) : (
                <>
                  Next up:{' '}
                  <strong className="text-[#20242C]">
                    {currentConcept.title}
                  </strong>{' '}
                  — {currentConcept.objective}
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onResumeLesson(activeLesson.id, currentConcept.id)}
            className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-5 py-3 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
          >
            <BookOpen className="h-4 w-4" />
            {allUnitsCompleted
              ? 'Review Course'
              : completedCount > 0
                ? 'Resume Lesson'
                : 'Start Lesson'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E7E0D3]"
            role="progressbar"
            aria-valuenow={Math.round((completedCount / totalConcepts) * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#873D48]"
              style={{ width: `${(completedCount / totalConcepts) * 100}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-[#5A5852]">
            {completedCount} of {totalConcepts} concepts complete
          </span>
        </div>
      </section>

      {/* 2. Active Courses & Progress (Clean Editorial Rows) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#20242C]">
            Active Courses
          </h2>
          <button
            type="button"
            onClick={onOpenSubjects}
            className="text-xs font-semibold text-[#873D48] hover:underline"
          >
            Explore all subjects →
          </button>
        </div>

        <div className="divide-y divide-[#D8D0C3] border-y border-[#D8D0C3]">
          {lessons.map((lesson) => {
            const prog = profile.lessonProgress[lesson.id];
            const done = prog?.completedConcepts.length ?? 0;
            const mastered = prog?.masteredConcepts.length ?? 0;
            const total = lesson.concepts.length;
            const pct = Math.round((done / total) * 100);

            return (
              <div
                key={lesson.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#716F69]">
                    {lesson.subject} · {lesson.gradeLevel}
                  </p>
                  <h3 className="text-lg font-semibold text-[#20242C]">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-[#5A5852]">
                    {done}/{total} completed · {mastered}/{total} mastered (
                    {pct}%)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onResumeLesson(lesson.id)}
                  className="rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-4 py-2 text-xs font-semibold text-[#20242C] hover:border-[#873D48] hover:text-[#873D48]"
                >
                  Open Classroom
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Recommended Revision & Certificates (Two-column editorial split) */}
      <div className="grid gap-10 md:grid-cols-2">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#20242C]">
            Recommended Revision
          </h2>
          {revisionCandidates.length === 0 ? (
            <p className="text-sm text-[#5A5852]">
              You have mastered every concept across your active courses.
            </p>
          ) : (
            <ul className="divide-y divide-[#D8D0C3] border-y border-[#D8D0C3]">
              {revisionCandidates.slice(0, 3).map(({ lesson, concept }) => (
                <li
                  key={concept.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#20242C]">
                      {concept.title}
                    </p>
                    <p className="truncate text-xs text-[#716F69]">
                      {lesson.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onResumeLesson(lesson.id, concept.id)}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#873D48] hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" /> Practice
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#20242C]">
            Achievements &amp; Certificates
          </h2>
          {masteredCourses.length === 0 ? (
            <div className="border-l-2 border-[#C5A46D] pl-4 text-sm text-[#5A5852]">
              Complete and master all concepts in a course to earn your
              printable completion certificate.
            </div>
          ) : (
            <ul className="space-y-2.5">
              {masteredCourses.map((course) => (
                <li
                  key={course.id}
                  className="flex items-center gap-3 rounded-lg border border-[#C5A46D] bg-[#FFFEFA] p-4"
                >
                  <Award className="h-6 w-6 shrink-0 text-[#C5A46D]" />
                  <div>
                    <p className="text-sm font-semibold text-[#20242C]">
                      {course.title} — Mastered
                    </p>
                    <p className="text-xs text-[#5A5852]">
                      All {course.concepts.length} concepts passed mastery
                      verification.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
