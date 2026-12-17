import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const InteractiveEquivalentLesson: React.FC = () => {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [opMode, setOpMode] = useState<'multiply' | 'add'>('multiply');
  const [factor, setFactor] = useState<number>(2);
  const [challengeNum, setChallengeNum] = useState<number>(6);
  const [challengeTested, setChallengeTested] = useState(false);

  const resultNum = opMode === 'multiply' ? 1 * factor : 1 + factor;
  const resultDen = opMode === 'multiply' ? 3 * factor : 3 + factor;
  const resultPct = ((resultNum / resultDen) * 100).toFixed(1);
  const isEquivalent = Math.abs(resultNum / resultDen - 1 / 3) < 0.001;

  const isChallengeCorrect = challengeNum === 8;

  return (
    <div className="max-w-3xl space-y-10">
      {/* Phase 1: Make a Prediction */}
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
          Experimentation · Step 1: Predict
        </p>
        <h2 className="text-xl font-semibold text-[#20242C]">
          Before testing, predict what happens when we slice 1/3 into smaller
          pieces:
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {[
            'Total shaded amount gets larger',
            'Total shaded amount stays the exact same',
            'Total shaded amount gets smaller',
          ].map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={prediction === opt}
              onClick={() => setPrediction(opt)}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                prediction === opt
                  ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                  : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C] hover:border-[#873D48]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {prediction && (
          <p className="text-xs text-[#5A5852]">
            {prediction.includes('exact same')
              ? 'Hypothesis recorded: you predicted area stays conserved. Test it below!'
              : 'Hypothesis recorded. Run the experiment below to see if the shaded area changes or stays conserved!'}
          </p>
        )}
      </section>

      {/* Phase 2: Guided Experimentation (Multiply vs Add) */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              Experimentation · Step 2: Test Operations
            </p>
            <h2 className="text-xl font-semibold text-[#20242C]">
              Compare Multiplying vs. Adding to Both Parts of 1/3
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              aria-pressed={opMode === 'multiply'}
              onClick={() => setOpMode('multiply')}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                opMode === 'multiply'
                  ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                  : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852]'
              }`}
            >
              Multiply (×k)
            </button>
            <button
              type="button"
              aria-pressed={opMode === 'add'}
              onClick={() => setOpMode('add')}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                opMode === 'add'
                  ? 'border-[#873D48] bg-[#873D48] text-[#FFFEFA]'
                  : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852]'
              }`}
            >
              Add (+k)
            </button>
          </div>
        </div>

        <div className="space-y-4 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <label
              htmlFor="exp-factor"
              className="text-sm font-medium text-[#20242C]"
            >
              Factor <strong>k = {factor}</strong> → Result:{' '}
              <strong className="text-[#873D48]">
                {resultNum}/{resultDen} ({resultPct}%)
              </strong>
            </label>
            <input
              id="exp-factor"
              type="range"
              min={1}
              max={4}
              step={1}
              value={factor}
              onChange={(e) => setFactor(Number(e.target.value))}
              className="w-44 accent-[#873D48]"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-[#5A5852]">Reference: 1/3 (33.3%)</p>
            <div className="grid grid-cols-3 gap-1 rounded bg-[#E7E0D3] p-1">
              <div className="h-8 rounded bg-[#716F69]" />
              <div className="h-8 rounded bg-[#FFFEFA]" />
              <div className="h-8 rounded bg-[#FFFEFA]" />
            </div>

            <p className="pt-1 text-xs font-semibold text-[#873D48]">
              Experimental Bar: {resultNum}/{resultDen} ({resultPct}%) —{' '}
              {isEquivalent ? 'ALIGNED (Equivalent!)' : 'DRIFTED (Not Equivalent!)'}
            </p>
            <div
              className="grid gap-1 rounded bg-[#E7E0D3] p-1"
              style={{
                gridTemplateColumns: `repeat(${resultDen}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: resultDen }, (_, i) => i + 1).map((n) => (
                <div
                  key={n}
                  className={`h-8 rounded ${
                    n <= resultNum
                      ? isEquivalent
                        ? 'bg-[#873D48]'
                        : 'bg-[#C5A46D]'
                      : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Phase 3: Target Hypothesis Construction Challenge */}
      <section className="space-y-4 border-t border-[#D8D0C3] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Experimentation · Step 3: Construct
          </p>
          <h2 className="text-xl font-semibold text-[#20242C]">
            Construct a fraction with denominator 12 that is equivalent to 2/3
          </h2>
        </div>

        <div className="space-y-4 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
          <div>
            <p className="mb-1 text-xs text-[#5A5852]">Target: 2/3 (66.7%)</p>
            <div className="grid grid-cols-3 gap-1 rounded bg-[#E7E0D3] p-1">
              <div className="h-8 rounded bg-[#716F69]" />
              <div className="h-8 rounded bg-[#716F69]" />
              <div className="h-8 rounded bg-[#FFFEFA]" />
            </div>
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold text-[#873D48]">
              Your Construction: {challengeNum}/12 (
              {Math.round((challengeNum / 12) * 100)}%)
            </p>
            <div className="grid grid-cols-12 gap-0.5 rounded bg-[#E7E0D3] p-1">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <div
                  key={n}
                  className={`h-8 rounded-sm ${
                    n <= challengeNum ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label
              htmlFor="challenge-num"
              className="text-sm font-medium text-[#20242C]"
            >
              Numerator: <strong className="text-[#873D48]">{challengeNum}</strong>{' '}
              / 12
            </label>
            <input
              id="challenge-num"
              type="range"
              min={1}
              max={12}
              step={1}
              value={challengeNum}
              onChange={(e) => {
                setChallengeNum(Number(e.target.value));
                setChallengeTested(false);
              }}
              className="w-44 accent-[#873D48]"
            />
          </div>

          <button
            type="button"
            onClick={() => setChallengeTested(true)}
            className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] hover:bg-[#6F303A]"
          >
            Test Hypothesis
          </button>

          {challengeTested && (
            <div
              aria-live="polite"
              className={`flex items-start gap-2.5 rounded-md border p-4 text-sm ${
                isChallengeCorrect
                  ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                  : 'border-amber-700/30 bg-amber-50 text-amber-950'
              }`}
            >
              {isChallengeCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              )}
              <p>
                {isChallengeCorrect
                  ? 'Verified! Since 3 × 4 = 12, multiplying the numerator 2 × 4 gives 8. So 8/12 = 2/3.'
                  : `${challengeNum}/12 is ${Math.round((challengeNum / 12) * 100)}%, whereas 2/3 is ~67%. Notice 3 scales to 12 by ×4—apply ×4 to the numerator 2 as well.`}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
