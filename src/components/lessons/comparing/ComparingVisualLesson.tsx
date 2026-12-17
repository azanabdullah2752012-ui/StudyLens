import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const ComparingVisualLesson: React.FC = () => {
  const [choice, setChoice] = useState<'3/4' | '5/6' | null>(null);
  const [checked, setChecked] = useState(false);

  return (
    <div className="max-w-3xl space-y-10">
      {/* Stage 1: Unit Fraction Size Comparison */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Visual Reasoning · Stage 1
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Larger Denominator Means Smaller Pieces
          </h2>
        </div>

        <div className="space-y-3 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          {[
            { label: '1/3 (33.3%)', den: 3 },
            { label: '1/5 (20.0%)', den: 5 },
            { label: '1/8 (12.5%)', den: 8 },
          ].map((row) => (
            <div key={row.label}>
              <p className="mb-1 text-xs font-semibold text-[#5A5852]">
                {row.label}
              </p>
              <div
                role="img"
                aria-label={`Bar with 1 out of ${row.den} equal parts shaded`}
                className="grid gap-1 rounded bg-[#E7E0D3] p-1"
                style={{
                  gridTemplateColumns: `repeat(${row.den}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: row.den }, (_, i) => i + 1).map((p) => (
                  <div
                    key={p}
                    className={`h-7 rounded ${
                      p === 1 ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stage 2: 1/2 Benchmark Line */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Visual Reasoning · Stage 2
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Comparing Against the 1/2 Benchmark Line
          </h2>
        </div>

        <div className="relative space-y-3 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-1/2 border-r-2 border-dashed border-[#C5A46D]"
          />

          <div>
            <p className="mb-1 text-xs font-semibold text-[#5A5852]">
              3/8 (37.5% — short of 1/2)
            </p>
            <div className="grid grid-cols-8 gap-1 rounded bg-[#E7E0D3] p-1">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div
                  key={n}
                  className={`h-8 rounded ${
                    n <= 3 ? 'bg-[#C5A46D]' : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold text-[#873D48]">
              2/3 (66.7% — past 1/2)
            </p>
            <div className="grid grid-cols-3 gap-1 rounded bg-[#E7E0D3] p-1">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`h-8 rounded ${
                    n <= 2 ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stage 3: Close Comparison Visual Check */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Visual Check · Stage 3
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Both are over 1/2. Look at the shaded widths—which is larger: 3/4 or
            5/6?
          </h2>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            aria-pressed={choice === '3/4'}
            onClick={() => {
              setChoice('3/4');
              setChecked(false);
            }}
            className={`w-full rounded-lg border p-3.5 text-left ${
              choice === '3/4'
                ? 'border-[#873D48] bg-[#FFFEFA]'
                : 'border-[#D8D0C3] bg-[#FFFEFA]/70'
            }`}
          >
            <p className="mb-1.5 text-xs font-semibold text-[#20242C]">
              3/4 (= 9/12)
            </p>
            <div className="grid grid-cols-4 gap-1 rounded bg-[#E7E0D3] p-1">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className={`h-7 rounded ${
                    n <= 3 ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </button>

          <button
            type="button"
            aria-pressed={choice === '5/6'}
            onClick={() => {
              setChoice('5/6');
              setChecked(false);
            }}
            className={`w-full rounded-lg border p-3.5 text-left ${
              choice === '5/6'
                ? 'border-[#873D48] bg-[#FFFEFA]'
                : 'border-[#D8D0C3] bg-[#FFFEFA]/70'
            }`}
          >
            <p className="mb-1.5 text-xs font-semibold text-[#20242C]">
              5/6 (= 10/12)
            </p>
            <div className="grid grid-cols-6 gap-1 rounded bg-[#E7E0D3] p-1">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className={`h-7 rounded ${
                    n <= 5 ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </button>
        </div>

        <button
          type="button"
          disabled={!choice}
          onClick={() => setChecked(true)}
          className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] disabled:opacity-40"
        >
          Verify Visual Comparison
        </button>

        {checked && choice && (
          <div
            aria-live="polite"
            className={`flex items-start gap-2.5 rounded-md border p-4 text-sm ${
              choice === '5/6'
                ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                : 'border-amber-700/30 bg-amber-50 text-amber-950'
            }`}
          >
            {choice === '5/6' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            )}
            <p>
              {choice === '5/6'
                ? 'Correct! 5/6 leaves only 1/6 unshaded, while 3/4 leaves 1/4 unshaded. Since 1/6 < 1/4, 5/6 covers more of the whole (10/12 > 9/12).'
                : 'Look at the unshaded gap at the right: 3/4 is missing 1/4 (25%), while 5/6 is missing only 1/6 (~17%). So 5/6 is larger.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
