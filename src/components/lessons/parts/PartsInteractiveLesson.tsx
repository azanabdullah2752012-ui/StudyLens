import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const PartsInteractiveLesson: React.FC = () => {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [numerator, setNumerator] = useState<number>(2);
  const [denominator, setDenominator] = useState<number>(5);
  const [challengeNum, setChallengeNum] = useState<number>(3);
  const [challengeDen, setChallengeDen] = useState<number>(5);
  const [tested, setTested] = useState(false);

  const safeNum = Math.min(numerator, denominator);
  const pct = Math.round((safeNum / denominator) * 100);
  const isTarget = challengeNum === 3 && challengeDen === 8;

  return (
    <div className="max-w-3xl space-y-10">
      {/* Step 1: Predict */}
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
          Experimentation · Step 1: Predict
        </p>
        <h2 className="text-xl font-semibold text-[#20242C]">
          If you shade all 6 equal parts of a 6-part bar (6/6), what does that
          equal?
        </h2>
        <div className="flex flex-wrap gap-2">
          {['0 wholes', '1 complete whole', '6 wholes'].map((opt) => (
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
            {prediction === '1 complete whole'
              ? 'Correct! All 6 parts out of 6 make 1 complete whole. Test it on the bar below.'
              : 'Test it below by setting Denominator = 6 and Numerator = 6 to see how much of the bar is filled.'}
          </p>
        )}
      </section>

      {/* Step 2: Manipulate Numerator & Denominator + Number Line */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Experimentation · Step 2: Manipulate &amp; Observe
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Explore How Numerator &amp; Denominator Control the Fraction
          </h2>
        </div>

        <div className="space-y-5 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          <div
            role="img"
            aria-label={`Fraction bar showing ${safeNum} out of ${denominator} equal parts shaded`}
            className="grid gap-1 rounded bg-[#E7E0D3] p-1.5"
            style={{
              gridTemplateColumns: `repeat(${denominator}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: denominator }, (_, i) => i + 1).map((p) => (
              <div
                key={p}
                className={`flex h-11 items-center justify-center rounded text-[10px] sm:text-xs font-semibold ${
                  p <= safeNum
                    ? 'bg-[#873D48] text-[#FFFEFA]'
                    : 'bg-[#FFFEFA] text-[#5A5852]'
                }`}
              >
                <span className={denominator > 7 ? 'hidden sm:inline' : ''}>
                  1/{denominator}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded border border-[#D8D0C3] bg-[#F6F2E9] px-5 py-4">
            <div className="relative flex h-6 items-center">
              <div className="h-1.5 w-full rounded-full bg-[#E7E0D3]" />
              <div
                className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFFEFA] bg-[#873D48]"
                style={{ left: `${(safeNum / denominator) * 100}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs font-medium text-[#5A5852]">
              <span>0</span>
              <span className="font-semibold text-[#873D48]">
                {safeNum}/{denominator} ({pct}%)
              </span>
              <span>1 Whole</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="parts-num"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Numerator: <span className="text-[#873D48]">{safeNum}</span>
              </label>
              <input
                id="parts-num"
                type="range"
                min={0}
                max={denominator}
                value={safeNum}
                onChange={(e) => setNumerator(Number(e.target.value))}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
            <div>
              <label
                htmlFor="parts-den"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Denominator:{' '}
                <span className="text-[#873D48]">{denominator}</span>
              </label>
              <input
                id="parts-den"
                type="range"
                min={2}
                max={10}
                value={denominator}
                onChange={(e) => {
                  const d = Number(e.target.value);
                  setDenominator(d);
                  if (numerator > d) setNumerator(d);
                }}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Step 3: Misconception-Aware Construction Challenge */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Experimentation · Step 3: Construct
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            A bar has 3 shaded pieces and 5 unshaded pieces. Build the fraction
            of the WHOLE bar that is shaded:
          </h2>
        </div>

        <div className="space-y-4 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="parts-c-num"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Numerator: <span className="text-[#873D48]">{challengeNum}</span>
              </label>
              <input
                id="parts-c-num"
                type="range"
                min={1}
                max={10}
                value={challengeNum}
                onChange={(e) => {
                  setChallengeNum(Number(e.target.value));
                  setTested(false);
                }}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
            <div>
              <label
                htmlFor="parts-c-den"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Denominator:{' '}
                <span className="text-[#873D48]">{challengeDen}</span>
              </label>
              <input
                id="parts-c-den"
                type="range"
                min={2}
                max={10}
                value={challengeDen}
                onChange={(e) => {
                  setChallengeDen(Number(e.target.value));
                  setTested(false);
                }}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
          </div>

          <p className="text-sm font-semibold text-[#20242C]">
            Your Fraction: <span className="text-[#873D48]">{challengeNum}/{challengeDen}</span>
          </p>

          <button
            type="button"
            onClick={() => setTested(true)}
            className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA]"
          >
            Test Construction
          </button>

          {tested && (
            <div
              aria-live="polite"
              className={`flex items-start gap-2.5 rounded-md border p-4 text-sm ${
                isTarget
                  ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                  : 'border-amber-700/30 bg-amber-50 text-amber-950'
              }`}
            >
              {isTarget ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              )}
              <p>
                {isTarget
                  ? 'Verified! 3 shaded + 5 unshaded = 8 total equal parts in the whole, giving 3/8.'
                  : challengeNum === 3 && challengeDen === 5
                    ? 'Watch out for the common trap! 5 is only the unshaded pieces—add 3 + 5 to find the total equal pieces in the whole (8).'
                    : 'Remember: Numerator = shaded pieces (3), Denominator = total equal pieces in the whole (3 + 5 = 8).'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
