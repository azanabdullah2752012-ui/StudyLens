import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { StackedFraction } from '../../FractionDisplay';

export const VisualEquivalentLesson: React.FC = () => {
  const [cutFactor, setCutFactor] = useState<number>(2);
  const [visualChoice, setVisualChoice] = useState<number | null>(null);
  const [checkedVisual, setCheckedVisual] = useState(false);

  const options = [
    { label: '4 / 6', num: 4, den: 6, isCorrect: true },
    { label: '3 / 4', num: 3, den: 4, isCorrect: false },
    { label: '3 / 5', num: 3, den: 5, isCorrect: false },
  ];

  return (
    <div className="max-w-3xl space-y-10">
      {/* Stage 1: Visual Transformation */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              Visual Reasoning · Stage 1
            </p>
            <h2 className="text-xl font-semibold text-[#20242C]">
              Observe Area Conservation When Slicing
            </h2>
          </div>

          <div
            role="group"
            aria-label="Slice factor"
            className="flex items-center gap-1.5"
          >
            {[1, 2, 3, 4].map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={cutFactor === k}
                onClick={() => setCutFactor(k)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  cutFactor === k
                    ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                    : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852] hover:border-[#873D48]'
                }`}
              >
                ×{k}
              </button>
            ))}
          </div>
        </div>

        <p className="max-w-prose text-sm text-[#5A5852]">
          Notice the dashed alignment line at <strong>1/3</strong>. As you
          increase the slice factor, the grid lines multiply—but the shaded
          width never moves.
        </p>

        <div className="relative space-y-3 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          {/* Alignment guide at 33.33% */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 border-r-2 border-dashed border-[#C5A46D]"
            style={{ left: 'calc(33.333% + 6px)' }}
          />

          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-medium text-[#5A5852]">
              <span>Original: 1/3</span>
              <span>33.3% of whole</span>
            </div>
            <div
              role="img"
              aria-label="Original bar with 1 out of 3 equal parts shaded"
              className="grid grid-cols-3 gap-1 rounded border border-[#D8D0C3] bg-[#E7E0D3] p-1"
            >
              <div className="h-10 rounded bg-[#873D48]" />
              <div className="h-10 rounded bg-[#FFFEFA]" />
              <div className="h-10 rounded bg-[#FFFEFA]" />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-[#873D48]">
              <span>
                Sliced ×{cutFactor}: {cutFactor}/{3 * cutFactor}
              </span>
              <span>Still 33.3% of whole</span>
            </div>
            <div
              role="img"
              aria-label={`Sliced bar with ${cutFactor} out of ${3 * cutFactor} equal parts shaded, aligned with 1/3`}
              className="grid gap-1 rounded border border-[#D8D0C3] bg-[#E7E0D3] p-1"
              style={{
                gridTemplateColumns: `repeat(${3 * cutFactor}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: 3 * cutFactor }, (_, i) => i + 1).map(
                (n) => (
                  <div
                    key={n}
                    className={`h-10 rounded transition-colors ${
                      n <= cutFactor ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                    }`}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stage 2: Visual Non-Example Comparison */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Visual Reasoning · Stage 2
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Why Multiplying Works (and Adding Fails)
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-800">
                Multiply both by 2 (Equivalent)
              </span>
              <div className="flex items-center gap-1.5 text-sm">
                <StackedFraction numerator="1" denominator="3" />
                <span>=</span>
                <StackedFraction numerator="2" denominator="6" />
              </div>
            </div>
            <div
              role="img"
              aria-label="1/3 and 2/6 bars aligned to identical shaded width"
              className="space-y-2"
            >
              <div className="grid grid-cols-3 gap-1 rounded bg-[#E7E0D3] p-1">
                <div className="h-7 rounded bg-[#873D48]" />
                <div className="h-7 rounded bg-[#FFFEFA]" />
                <div className="h-7 rounded bg-[#FFFEFA]" />
              </div>
              <div className="grid grid-cols-6 gap-1 rounded bg-[#E7E0D3] p-1">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className={`h-7 rounded ${
                      n <= 2 ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs text-[#5A5852]">
              Every shaded edge lines up identically.
            </p>
          </div>

          <div className="space-y-3 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#873D48]">
                Add +1 to both (Not Equivalent)
              </span>
              <div className="flex items-center gap-1.5 text-sm">
                <StackedFraction numerator="1" denominator="3" />
                <span>≠</span>
                <StackedFraction numerator="2" denominator="4" />
              </div>
            </div>
            <div
              role="img"
              aria-label="1/3 bar compared to 2/4 bar, showing 2/4 extends past 1/3 to 50%"
              className="space-y-2"
            >
              <div className="grid grid-cols-3 gap-1 rounded bg-[#E7E0D3] p-1">
                <div className="h-7 rounded bg-[#873D48]" />
                <div className="h-7 rounded bg-[#FFFEFA]" />
                <div className="h-7 rounded bg-[#FFFEFA]" />
              </div>
              <div className="grid grid-cols-4 gap-1 rounded bg-[#E7E0D3] p-1">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className={`h-7 rounded ${
                      n <= 2 ? 'bg-[#C5A46D]' : 'bg-[#FFFEFA]'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs text-[#5A5852]">
              2/4 stretches to 50%—larger than 1/3 (33.3%).
            </p>
          </div>
        </div>
      </section>

      {/* Stage 3: Visual Equivalence Check */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Visual Check · Stage 3
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Which visual bar covers the exact same width as 2/3?
          </h2>
        </div>

        <div className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-4">
          <p className="mb-1.5 text-xs font-semibold text-[#5A5852]">
            Target: 2/3 (66.7%)
          </p>
          <div className="grid grid-cols-3 gap-1 rounded bg-[#E7E0D3] p-1">
            <div className="h-8 rounded bg-[#873D48]" />
            <div className="h-8 rounded bg-[#873D48]" />
            <div className="h-8 rounded bg-[#FFFEFA]" />
          </div>
        </div>

        <div className="space-y-2.5">
          {options.map((opt, idx) => {
            const isSelected = visualChoice === idx;
            return (
              <button
                key={opt.label}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setVisualChoice(idx);
                  setCheckedVisual(false);
                }}
                className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-[#873D48] bg-[#FFFEFA]'
                    : 'border-[#D8D0C3] bg-[#FFFEFA]/70 hover:bg-[#FFFEFA]'
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#20242C]">
                  <span>Option {opt.label}</span>
                  {checkedVisual && isSelected && (
                    <span className="text-[#873D48]">
                      {Math.round((opt.num / opt.den) * 100)}%
                    </span>
                  )}
                </div>
                <div
                  className="grid gap-1 rounded bg-[#E7E0D3] p-1"
                  style={{
                    gridTemplateColumns: `repeat(${opt.den}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: opt.den }, (_, i) => i + 1).map(
                    (part) => (
                      <div
                        key={part}
                        className={`h-6 rounded ${
                          part <= opt.num ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                        }`}
                      />
                    )
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={visualChoice === null}
          onClick={() => setCheckedVisual(true)}
          className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] hover:bg-[#6F303A] disabled:opacity-40"
        >
          Verify Visual Match
        </button>

        {checkedVisual && visualChoice !== null && (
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
                ? 'Exact visual match! Cutting each 1/3 into 2 pieces turns 2/3 into 4/6 without changing the shaded width.'
                : 'Compare the shaded edges carefully: 3/4 (75%) is wider than 2/3, and 3/5 (60%) is narrower. Look for 4/6.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
