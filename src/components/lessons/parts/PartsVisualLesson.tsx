import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const PartsVisualLesson: React.FC = () => {
  const [shadedCount, setShadedCount] = useState<number>(2);
  const [visualChoice, setVisualChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const options = [
    { label: 'Option A', num: 3, den: 4, isCorrect: false },
    { label: 'Option B', num: 3, den: 5, isCorrect: true },
    { label: 'Option C', num: 2, den: 5, isCorrect: false },
  ];

  return (
    <div className="max-w-3xl space-y-10">
      {/* Stage 1: Equal vs Unequal Partitioning */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Visual Reasoning · Stage 1
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Why Parts Must Be Equal in Size
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2.5 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
            <span className="text-xs font-semibold text-emerald-800">
              Valid Fraction: 1/4 (Equal Parts)
            </span>
            <div
              role="img"
              aria-label="Bar split into 4 equal parts with 1 part shaded"
              className="grid grid-cols-4 gap-1 rounded bg-[#E7E0D3] p-1"
            >
              <div className="h-9 rounded bg-[#873D48]" />
              <div className="h-9 rounded bg-[#FFFEFA]" />
              <div className="h-9 rounded bg-[#FFFEFA]" />
              <div className="h-9 rounded bg-[#FFFEFA]" />
            </div>
            <p className="text-xs text-[#5A5852]">
              Every part has the exact same width, so 1 shaded part = 1/4.
            </p>
          </div>

          <div className="space-y-2.5 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
            <span className="text-xs font-semibold text-[#873D48]">
              Not 1/4 (Unequal Parts)
            </span>
            <div
              role="img"
              aria-label="Bar split into 4 unequal parts where the shaded piece is much larger than the other 3"
              className="grid gap-1 rounded bg-[#E7E0D3] p-1"
              style={{ gridTemplateColumns: '3fr 1fr 1fr 1fr' }}
            >
              <div className="h-9 rounded bg-[#C5A46D]" />
              <div className="h-9 rounded bg-[#FFFEFA]" />
              <div className="h-9 rounded bg-[#FFFEFA]" />
              <div className="h-9 rounded bg-[#FFFEFA]" />
            </div>
            <p className="text-xs text-[#5A5852]">
              Even though 1 of 4 pieces is shaded, it covers half the bar—not
              1/4.
            </p>
          </div>
        </div>
      </section>

      {/* Stage 2: Counting Equal Parts up to 1 Whole */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              Visual Reasoning · Stage 2
            </p>
            <h2 className="text-xl font-semibold text-[#20242C]">
              Building from 0/4 to 1 Whole (4/4)
            </h2>
          </div>

          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={shadedCount === n}
                onClick={() => setShadedCount(n)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                  shadedCount === n
                    ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                    : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852]'
                }`}
              >
                {n}/4
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5 space-y-3">
          <div className="flex justify-between text-xs font-semibold text-[#20242C]">
            <span>
              {shadedCount} selected out of 4 equal parts ({shadedCount}/4)
            </span>
            <span className="text-[#873D48]">
              {shadedCount === 4 ? '1 Complete Whole!' : `${shadedCount * 25}%`}
            </span>
          </div>
          <div
            role="img"
            aria-label={`Bar with ${shadedCount} out of 4 equal parts shaded`}
            className="grid grid-cols-4 gap-1.5 rounded bg-[#E7E0D3] p-1.5"
          >
            {[1, 2, 3, 4].map((p) => (
              <div
                key={p}
                className={`flex h-10 items-center justify-center rounded text-xs font-semibold ${
                  p <= shadedCount
                    ? 'bg-[#873D48] text-[#FFFEFA]'
                    : 'bg-[#FFFEFA] text-[#5A5852]'
                }`}
              >
                1/4
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage 3: Visual Identification Check */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Visual Check · Stage 3
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Which visual bar represents 3/5?
          </h2>
        </div>

        <div className="space-y-2.5">
          {options.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              aria-pressed={visualChoice === idx}
              onClick={() => {
                setVisualChoice(idx);
                setChecked(false);
              }}
              className={`w-full rounded-lg border p-3.5 text-left ${
                visualChoice === idx
                  ? 'border-[#873D48] bg-[#FFFEFA]'
                  : 'border-[#D8D0C3] bg-[#FFFEFA]/70'
              }`}
            >
              <p className="mb-1.5 text-xs font-semibold text-[#20242C]">
                {opt.label}
              </p>
              <div
                className="grid gap-1 rounded bg-[#E7E0D3] p-1"
                style={{
                  gridTemplateColumns: `repeat(${opt.den}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: opt.den }, (_, i) => i + 1).map((p) => (
                  <div
                    key={p}
                    className={`h-7 rounded ${
                      p <= opt.num ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                    }`}
                  />
                ))}
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={visualChoice === null}
          onClick={() => setChecked(true)}
          className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] disabled:opacity-40"
        >
          Verify Visual Match
        </button>

        {checked && visualChoice !== null && (
          <div
            aria-live="polite"
            className={`flex items-start gap-2.5 rounded-md border p-4 text-sm ${
              options[visualChoice].isCorrect
                ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                : 'border-amber-700/30 bg-amber-50 text-amber-950'
            }`}
          >
            {options[visualChoice].isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            )}
            <p>
              {options[visualChoice].isCorrect
                ? 'Correct! Option B has 5 equal parts in total (denominator 5) with 3 shaded (numerator 3).'
                : 'Count both the total equal segments and the shaded segments: 3/5 needs 5 total parts with 3 shaded.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
