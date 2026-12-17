import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const ComparingInteractiveLesson: React.FC = () => {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [commonDenomMode, setCommonDenomMode] = useState(false);
  const [num, setNum] = useState(3);
  const [den, setDen] = useState(5);
  const [tested, setTested] = useState(false);

  const safeNum = Math.min(num, den);
  const val = safeNum / den;
  const pct = Math.round(val * 100);
  const inRange = val > 0.5 && val < 0.75;

  return (
    <div className="max-w-3xl space-y-10">
      {/* Step 1: Predict */}
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
          Experimentation · Step 1: Predict
        </p>
        <h2 className="text-xl font-semibold text-[#20242C]">
          Which fraction is larger: 1/4 or 1/6?
        </h2>
        <div className="flex flex-wrap gap-2">
          {['1/4 is larger', '1/6 is larger', 'They are equal'].map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={prediction === opt}
              onClick={() => setPrediction(opt)}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold ${
                prediction === opt
                  ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                  : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {prediction && (
          <p className="text-xs text-[#5A5852]">
            {prediction === '1/4 is larger'
              ? 'Right! Splitting a whole into 4 pieces makes larger pieces than splitting it into 6.'
              : 'Remember: a larger denominator cuts the whole into smaller pieces, so 1/4 > 1/6.'}
          </p>
        )}
      </section>

      {/* Step 2: Common Denominator Alignment Lab */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              Experimentation · Step 2: Align Piece Sizes
            </p>
            <h2 className="text-xl font-semibold text-[#20242C]">
              Compare 3/4 and 5/6 by Switching to a Common Denominator (12)
            </h2>
          </div>

          <button
            type="button"
            aria-pressed={commonDenomMode}
            onClick={() => setCommonDenomMode((m) => !m)}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold ${
              commonDenomMode
                ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C]'
            }`}
          >
            {commonDenomMode
              ? 'Showing Common Denominator (12)'
              : 'Convert to Common Denominator (12)'}
          </button>
        </div>

        <div className="space-y-4 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          <div>
            <p className="mb-1 text-xs font-semibold text-[#5A5852]">
              {commonDenomMode ? '3/4 = 9/12' : '3/4'}
            </p>
            <div
              className="grid gap-0.5 rounded bg-[#E7E0D3] p-1"
              style={{
                gridTemplateColumns: `repeat(${commonDenomMode ? 12 : 4}, minmax(0, 1fr))`,
              }}
            >
              {Array.from(
                { length: commonDenomMode ? 12 : 4 },
                (_, i) => i + 1
              ).map((p) => (
                <div
                  key={p}
                  className={`h-8 rounded-sm ${
                    p <= (commonDenomMode ? 9 : 3)
                      ? 'bg-[#873D48]'
                      : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold text-[#873D48]">
              {commonDenomMode ? '5/6 = 10/12 (Larger by 1/12)' : '5/6'}
            </p>
            <div
              className="grid gap-0.5 rounded bg-[#E7E0D3] p-1"
              style={{
                gridTemplateColumns: `repeat(${commonDenomMode ? 12 : 6}, minmax(0, 1fr))`,
              }}
            >
              {Array.from(
                { length: commonDenomMode ? 12 : 6 },
                (_, i) => i + 1
              ).map((p) => (
                <div
                  key={p}
                  className={`h-8 rounded-sm ${
                    p <= (commonDenomMode ? 10 : 5)
                      ? 'bg-[#873D48]'
                      : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Step 3: Benchmark Range Challenge */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Experimentation · Step 3: Construct in Range
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Build a fraction that is greater than 1/2 (50%) AND less than 3/4
            (75%):
          </h2>
        </div>

        <div className="space-y-4 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cmp-num"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Numerator: <span className="text-[#873D48]">{safeNum}</span>
              </label>
              <input
                id="cmp-num"
                type="range"
                min={1}
                max={den}
                value={safeNum}
                onChange={(e) => {
                  setNum(Number(e.target.value));
                  setTested(false);
                }}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
            <div>
              <label
                htmlFor="cmp-den"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Denominator: <span className="text-[#873D48]">{den}</span>
              </label>
              <input
                id="cmp-den"
                type="range"
                min={2}
                max={10}
                value={den}
                onChange={(e) => {
                  const d = Number(e.target.value);
                  setDen(d);
                  if (num > d) setNum(d);
                  setTested(false);
                }}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
          </div>

          <p className="text-sm font-semibold text-[#20242C]">
            Your Fraction:{' '}
            <span className="text-[#873D48]">
              {safeNum}/{den} ({pct}%)
            </span>
          </p>

          <button
            type="button"
            onClick={() => setTested(true)}
            className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA]"
          >
            Test Comparison
          </button>

          {tested && (
            <div
              aria-live="polite"
              className={`flex items-start gap-2.5 rounded-md border p-4 text-sm ${
                inRange
                  ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                  : 'border-amber-700/30 bg-amber-50 text-amber-950'
              }`}
            >
              {inRange ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              )}
              <p>
                {inRange
                  ? `Verified! ${safeNum}/${den} (${pct}%) sits strictly between 1/2 (50%) and 3/4 (75%).`
                  : val <= 0.5
                    ? `${safeNum}/${den} (${pct}%) is not greater than 1/2 (50%). Increase the numerator above half of ${den}.`
                    : `${safeNum}/${den} (${pct}%) is 75% or more. Lower the numerator so it stays under 3/4.`}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
