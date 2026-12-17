import React from 'react';
import { Bookmark, CheckCircle2 } from 'lucide-react';
import type { ConceptStep } from '../../types/learning';

interface StudyNotesPanelProps {
  concept: ConceptStep;
  personalNote: string;
  isBookmarked: boolean;
  onChangeNote: (note: string) => void;
  onToggleBookmark: () => void;
}

export const StudyNotesPanel: React.FC<StudyNotesPanelProps> = ({
  concept,
  personalNote,
  isBookmarked,
  onChangeNote,
  onToggleBookmark,
}) => {
  return (
    <div className="space-y-6">
      {/* Structured Auto-Generated Notes */}
      <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D0C3] pb-3">
          <div>
            <h4 className="font-editorial text-lg font-semibold text-[#20242C]">
              Structured Study Notes
            </h4>
            <p className="text-xs text-[#5A5852]">
              Definitions, rules, worked examples, and revision summary for{' '}
              {concept.title}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={isBookmarked}
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isBookmarked
                ? 'border-[#C5A46D] bg-[#FFFEFA] text-[#873D48]'
                : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C] hover:border-[#873D48]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark Concept'}</span>
          </button>
        </div>

        {/* Definitions */}
        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Key Definitions
          </h5>
          <dl className="mt-2 grid gap-2.5 sm:grid-cols-2">
            {concept.definitions.map((def) => (
              <div
                key={def.term}
                className="rounded-md border border-[#D8D0C3] bg-[#FFFEFA] p-3"
              >
                <dt className="text-sm font-semibold text-[#20242C]">
                  {def.term}
                </dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-[#5A5852]">
                  {def.meaning}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Rules & Formulas */}
        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Important Rules &amp; Formulas
          </h5>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#20242C]">
            {concept.rulesAndFormulas.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>

        {/* Common Mistake & Revision Summary */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-[#D8D0C3] bg-[#FFFEFA] p-3.5 text-xs">
            <p className="font-semibold text-[#873D48]">Common Mistake</p>
            <p className="mt-1 text-[#20242C]">
              {concept.misconception.commonMistake}
            </p>
          </div>
          <div className="rounded-md border border-[#C5A46D] bg-[#FFFEFA] p-3.5 text-xs">
            <p className="font-semibold text-[#873D48]">Revision Summary</p>
            <p className="mt-1 text-[#20242C]">{concept.revisionSummary}</p>
          </div>
        </div>
      </div>

      {/* Student Personal Notes */}
      <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="personal-note-input"
            className="font-editorial text-base font-semibold text-[#20242C]"
          >
            My Personal Notes
          </label>
          <span className="inline-flex items-center gap-1 text-xs text-[#873D48]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Saved automatically
          </span>
        </div>
        <textarea
          id="personal-note-input"
          rows={4}
          value={personalNote}
          onChange={(e) => onChangeNote(e.target.value)}
          placeholder="Write your own summary, questions, or reminders for this concept..."
          className="mt-2.5 w-full rounded-md border border-[#D8D0C3] bg-[#FFFEFA] p-3.5 text-sm text-[#20242C] placeholder-[#716F69] focus:border-[#873D48]"
        />
      </div>
    </div>
  );
};
