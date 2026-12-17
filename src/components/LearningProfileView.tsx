import React from 'react';
import { RefreshCw, BookOpen, Info, Sliders, Layers } from 'lucide-react';
import {
  FORMAT_DESCRIPTIONS,
  FORMAT_LABELS,
  getRecommendedFormats,
} from '../engine/adaptiveEngine';
import type { LearningFormat, LearningProfile } from '../types/learning';

interface LearningProfileViewProps {
  profile: LearningProfile;
  onUpdateWeight: (format: LearningFormat, value: number) => void;
  onRetakeAssessment: () => void;
  onStartLesson: () => void;
  onBrowseSubjects: () => void;
}

export const LearningProfileView: React.FC<LearningProfileViewProps> = ({
  profile,
  onUpdateWeight,
  onRetakeAssessment,
  onStartLesson,
  onBrowseSubjects,
}) => {
  const orderedFormats = getRecommendedFormats(
    profile.weights,
    profile.formatStats
  );
  const topFormat = orderedFormats[0];
  const secondaryFormat = orderedFormats[1];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header Card */}
      <section className="rounded-xl border border-[#D8D0C3] bg-[#FFFEFA] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#873D48]">
              Personalised Learning Profile
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#20242C] sm:text-3xl">
              Your Current Format Mix
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onBrowseSubjects}
              className="inline-flex items-center gap-2 rounded-md border border-[#D8D0C3] bg-[#F6F2E9] px-4 py-2.5 text-sm font-semibold text-[#20242C] transition-colors hover:border-[#873D48]"
            >
              <Layers className="h-4 w-4 text-[#873D48]" />
              Subjects
            </button>
            <button
              type="button"
              onClick={onStartLesson}
              className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
            >
              <BookOpen className="h-4 w-4" />
              Open Adaptive Lesson
            </button>
          </div>
        </div>

        {/* Non-diagnostic principle */}
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#873D48]" />
          <p className="text-sm leading-relaxed text-[#5A5852]">
            <strong className="text-[#20242C]">
              Initial estimate, not a diagnosis:
            </strong>{' '}
            StudyLens never permanently labels you as one type of learner.
            Lessons currently pair{' '}
            <strong className="text-[#20242C]">
              {FORMAT_LABELS[topFormat]}
            </strong>{' '}
            with{' '}
            <strong className="text-[#20242C]">
              {FORMAT_LABELS[secondaryFormat]}
            </strong>
            , while keeping all formats available and adapting as you practice.
          </p>
        </div>

        {/* Format Sliders */}
        <div className="mt-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#20242C]">
              <Sliders className="h-4 w-4 text-[#873D48]" />
              Adjust Your Preferences Anytime
            </h3>
            <button
              type="button"
              onClick={onRetakeAssessment}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#873D48] hover:underline"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retake Assessment
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {orderedFormats.map((fmt, index) => {
              const weight = profile.weights[fmt];
              return (
                <div
                  key={fmt}
                  className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`weight-${fmt}`}
                      className="text-sm font-semibold text-[#20242C]"
                    >
                      {FORMAT_LABELS[fmt]}
                    </label>
                    <span
                      className={`rounded border px-2 py-0.5 text-xs font-semibold ${
                        index === 0
                          ? 'border-[#C5A46D] bg-[#FFFEFA] text-[#873D48]'
                          : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852]'
                      }`}
                    >
                      {index === 0 ? 'Primary · ' : ''}
                      {weight}%
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5A5852]">
                    {FORMAT_DESCRIPTIONS[fmt]}
                  </p>
                  <input
                    id={`weight-${fmt}`}
                    type="range"
                    min={15}
                    max={95}
                    step={1}
                    value={weight}
                    onChange={(e) =>
                      onUpdateWeight(fmt, Number(e.target.value))
                    }
                    className="mt-3 w-full accent-[#873D48]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Adaptation Log */}
      <section className="rounded-xl border border-[#D8D0C3] bg-[#FFFEFA] p-6 shadow-sm">
        <h3 className="text-base font-semibold text-[#20242C]">
          Recent Adaptation Log
        </h3>
        {profile.adaptationHistory.length === 0 ? (
          <p className="mt-2 text-sm text-[#5A5852]">
            No lesson adaptations yet. Complete a concept check in the lesson
            to see how StudyLens adjusts to your feedback.
          </p>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {profile.adaptationHistory.slice(0, 5).map((evt) => (
              <li
                key={evt.id}
                className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] px-4 py-3 text-sm text-[#20242C]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">{evt.summary}</span>
                  <span className="text-xs text-[#5A5852]">
                    Clarity: {evt.clarityRating}/5
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
