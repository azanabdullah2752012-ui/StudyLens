import React from 'react';
import { Lightbulb } from 'lucide-react';
import type { ConceptStep } from '../../../types/learning';
import { StackedFraction } from '../../FractionDisplay';

interface TextualEquivalentLessonProps {
  concept: ConceptStep;
}

export const TextualEquivalentLesson: React.FC<
  TextualEquivalentLessonProps
> = ({ concept }) => {
  return (
    <article className="max-w-prose space-y-8">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#716F69]">
          Prerequisites: {concept.prerequisites.join(' · ')}
        </p>
        <p className="text-base leading-relaxed text-[#20242C]">
          {concept.intuitiveIntro}
        </p>

        {/* Formal Identity Notation */}
        <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] px-5 py-4">
          <div className="flex items-center gap-2.5 text-lg">
            <StackedFraction numerator="a" denominator="b" />
            <span>×</span>
            <StackedFraction numerator="k" denominator="k" />
            <span>=</span>
            <StackedFraction numerator="a · k" denominator="b · k" />
          </div>
          <span className="text-xs text-[#5A5852]">
            (for any nonzero number <em>k</em>)
          </span>
        </div>

        <div className="flex items-start gap-3 border-l-2 border-[#C5A46D] bg-[#FFFEFA] py-3 pr-4 pl-4">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" />
          <div className="text-sm">
            <p className="font-semibold text-[#20242C]">Key Principle</p>
            <p className="mt-0.5 text-[#5A5852]">{concept.revisionSummary}</p>
          </div>
        </div>
      </div>

      {/* Formal Definitions */}
      <section className="space-y-3 border-t border-[#D8D0C3] pt-6">
        <h2 className="text-xl font-semibold text-[#20242C]">
          Definitions &amp; Terminology
        </h2>
        <dl className="space-y-3">
          {concept.definitions.map((d) => (
            <div key={d.term}>
              <dt className="text-sm font-semibold text-[#20242C]">{d.term}</dt>
              <dd className="text-sm text-[#5A5852]">{d.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Logical Proof & Reasoning */}
      <section className="space-y-3 border-t border-[#D8D0C3] pt-6">
        <h2 className="text-xl font-semibold text-[#20242C]">
          Logical Reasoning
        </h2>
        <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#20242C]">
          {concept.textContent.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="pt-2 text-sm text-[#5A5852]">
          <strong className="text-[#20242C]">Why it holds:</strong>{' '}
          {concept.mathematicalReasoning}
        </p>
      </section>

      {/* Worked Examples */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-6">
        <h2 className="text-xl font-semibold text-[#20242C]">
          Worked Examples
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {concept.textContent.workedExamples.map((ex) => (
            <div
              key={ex.title}
              className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-4 text-xs"
            >
              <p className="font-semibold text-[#873D48]">{ex.title}</p>
              <p className="mt-1 text-sm text-[#20242C]">{ex.problem}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[#5A5852]">
                {ex.solutionSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Misconception */}
      <section className="border-t border-[#D8D0C3] pt-6">
        <h3 className="text-base font-semibold text-[#873D48]">
          Common Misconception
        </h3>
        <p className="mt-2 text-sm text-[#20242C]">
          {concept.misconception.commonMistake}
        </p>
        <p className="mt-1 text-sm text-[#5A5852]">
          {concept.misconception.whyIncorrect}
        </p>
      </section>
    </article>
  );
};
