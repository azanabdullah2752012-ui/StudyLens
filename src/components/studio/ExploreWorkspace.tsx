import React, { useEffect, useState } from 'react';
import type { ConceptStep } from '../../types/learning';

interface ExploreWorkspaceProps {
  concept: ConceptStep;
  mode?: 'visual' | 'interactive' | 'both';
}

export const ExploreWorkspace: React.FC<ExploreWorkspaceProps> = ({
  concept,
  mode = 'both',
}) => {
  const { interactiveContent, visualContent } = concept;
  const [numerator, setNumerator] = useState(1);
  const [denominator, setDenominator] = useState(
    interactiveContent.targetDenominator
  );
  const [scaleFactor, setScaleFactor] = useState(2);
  const [batches, setBatches] = useState(2);

  useEffect(() => {
    setNumerator(1);
    setDenominator(interactiveContent.targetDenominator);
    setScaleFactor(2);
    setBatches(2);
  }, [concept.id, interactiveContent.targetDenominator]);

  const safeNum = Math.min(numerator, denominator);
  const ratioPct = Math.round((safeNum / denominator) * 100);

  return (
    <div className="space-y-6">
      {/* Interactive Mathematical Explorer */}
      {(mode === 'interactive' || mode === 'both') && (
      <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-editorial text-lg font-semibold text-[#20242C]">
            Interactive Mathematical Lab
          </h4>
          <span className="rounded border border-[#C5A46D] bg-[#FFFEFA] px-2.5 py-0.5 text-xs font-semibold text-[#873D48]">
            Manipulate &amp; Observe
          </span>
        </div>
        <p className="mt-1 text-sm text-[#5A5852]">{interactiveContent.prompt}</p>

        {/* 1. Fraction Builder + Number Line */}
        {interactiveContent.type === 'fraction-builder' && (
          <div className="mt-5 space-y-5">
            <div
              role="img"
              aria-label={`Interactive fraction bar showing ${safeNum} out of ${denominator} equal parts shaded (${ratioPct}%)`}
              className="grid gap-1 sm:gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-2"
              style={{
                gridTemplateColumns: `repeat(${denominator}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: denominator }, (_, i) => i + 1).map(
                (part) => (
                  <div
                    key={part}
                    className={`flex h-12 items-center justify-center rounded text-[10px] sm:text-xs font-semibold transition-colors ${
                      part <= safeNum
                        ? 'bg-[#873D48] text-[#FFFEFA]'
                        : 'bg-[#FFFEFA] text-[#5A5852]'
                    }`}
                  >
                    <span className={denominator > 7 ? 'hidden sm:inline' : ''}>
                      1/{denominator}
                    </span>
                  </div>
                )
              )}
            </div>

            {/* Number Line 0 to 1 */}
            <div>
              <p className="mb-2 text-xs font-semibold text-[#5A5852]">
                Position on Number Line (0 to 1)
              </p>
              <div className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] px-5 py-4">
                <div className="relative flex h-6 items-center">
                  <div className="h-1.5 w-full rounded-full bg-[#E7E0D3]" />
                  <div
                    className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFFEFA] bg-[#873D48] shadow-sm"
                    style={{
                      left: `${(safeNum / denominator) * 100}%`,
                    }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs font-medium text-[#5A5852]">
                  <span>0</span>
                  <span className="font-semibold text-[#873D48]">
                    {safeNum}/{denominator} ({ratioPct}%)
                  </span>
                  <span>1</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="explore-num"
                  className="block text-xs font-semibold text-[#20242C]"
                >
                  Numerator (selected parts):{' '}
                  <span className="text-[#873D48]">{safeNum}</span>
                </label>
                <input
                  id="explore-num"
                  type="range"
                  min={0}
                  max={denominator}
                  step={1}
                  value={safeNum}
                  aria-valuetext={`${safeNum} out of ${denominator} (${ratioPct}%)`}
                  onChange={(e) => setNumerator(Number(e.target.value))}
                  className="mt-2 w-full accent-[#873D48]"
                />
              </div>
              <div>
                <label
                  htmlFor="explore-den"
                  className="block text-xs font-semibold text-[#20242C]"
                >
                  Denominator (equal parts):{' '}
                  <span className="text-[#873D48]">{denominator}</span>
                </label>
                <input
                  id="explore-den"
                  type="range"
                  min={2}
                  max={10}
                  step={1}
                  value={denominator}
                  onChange={(e) => {
                    const nextDen = Number(e.target.value);
                    setDenominator(nextDen);
                    if (numerator > nextDen) setNumerator(nextDen);
                  }}
                  className="mt-2 w-full accent-[#873D48]"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. Equivalent Fraction Multiplier */}
        {interactiveContent.type === 'equivalent-matcher' && (
          <div className="mt-5 space-y-4">
            <div className="space-y-3">
              <div>
                <p className="mb-1 text-xs font-semibold text-[#5A5852]">
                  Base Fraction: 1 / 3 (33%)
                </p>
                <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
                  <div className="flex h-10 items-center justify-center rounded bg-[#873D48] text-xs font-semibold text-[#FFFEFA]">
                    1/3
                  </div>
                  <div className="h-10 rounded bg-[#FFFEFA]" />
                  <div className="h-10 rounded bg-[#FFFEFA]" />
                </div>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold text-[#873D48]">
                  Scaled by ×{scaleFactor}: {1 * scaleFactor} / {3 * scaleFactor} (33%)
                </p>
                <div
                  role="img"
                  aria-label={`Equivalent fraction bar showing ${1 * scaleFactor} out of ${3 * scaleFactor} parts shaded, matching 1/3`}
                  className="grid gap-1 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5"
                  style={{
                    gridTemplateColumns: `repeat(${3 * scaleFactor}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: 3 * scaleFactor }, (_, i) => i + 1).map(
                    (part) => (
                      <div
                        key={part}
                        className={`flex h-10 items-center justify-center rounded text-[11px] font-semibold ${
                          part <= 1 * scaleFactor
                            ? 'bg-[#873D48] text-[#FFFEFA]'
                            : 'bg-[#FFFEFA] text-[#5A5852]'
                        }`}
                      >
                        1/{3 * scaleFactor}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="explore-scale"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Scale Factor (multiply top &amp; bottom by k):{' '}
                <span className="text-[#873D48]">×{scaleFactor}</span>
              </label>
              <input
                id="explore-scale"
                type="range"
                min={1}
                max={4}
                step={1}
                value={scaleFactor}
                onChange={(e) => setScaleFactor(Number(e.target.value))}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
          </div>
        )}

        {/* 3. Proportion & 1/2 Benchmark Comparator */}
        {interactiveContent.type === 'proportion-slider' && (
          <div className="mt-5 space-y-4">
            <div>
              <p className="mb-1 text-xs font-semibold text-[#5A5852]">
                Reference Benchmark: 1/2 (50%)
              </p>
              <div
                role="img"
                aria-label="Static reference bar showing 1 out of 2 parts shaded (one half)"
                className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5"
              >
                <div className="h-8 rounded bg-[#716F69]" />
                <div className="h-8 rounded bg-[#FFFEFA]" />
              </div>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold text-[#873D48]">
                Your Fraction: {safeNum}/{denominator} ({ratioPct}%) —{' '}
                {safeNum * 2 > denominator
                  ? 'Greater than 1/2'
                  : safeNum * 2 === denominator
                    ? 'Equal to 1/2'
                    : 'Less than 1/2'}
              </p>
              <div
                className="grid gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5"
                style={{
                  gridTemplateColumns: `repeat(${denominator}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: denominator }, (_, i) => i + 1).map(
                  (part) => (
                    <div
                      key={part}
                      className={`h-10 rounded ${
                        part <= safeNum ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                      }`}
                    />
                  )
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="prop-num"
                  className="block text-xs font-semibold text-[#20242C]"
                >
                  Numerator: <span className="text-[#873D48]">{safeNum}</span>
                </label>
                <input
                  id="prop-num"
                  type="range"
                  min={0}
                  max={denominator}
                  step={1}
                  value={safeNum}
                  onChange={(e) => setNumerator(Number(e.target.value))}
                  className="mt-2 w-full accent-[#873D48]"
                />
              </div>
              <div>
                <label
                  htmlFor="prop-den"
                  className="block text-xs font-semibold text-[#20242C]"
                >
                  Denominator:{' '}
                  <span className="text-[#873D48]">{denominator}</span>
                </label>
                <input
                  id="prop-den"
                  type="range"
                  min={2}
                  max={8}
                  step={1}
                  value={denominator}
                  onChange={(e) => {
                    const nextDen = Number(e.target.value);
                    setDenominator(nextDen);
                    if (numerator > nextDen) setNumerator(nextDen);
                  }}
                  className="mt-2 w-full accent-[#873D48]"
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. Ratio & Unit-Rate Batch Explorer */}
        {interactiveContent.type === 'ratio-explorer' && (
          <div className="mt-5 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-4">
                <p className="text-xs text-[#5A5852]">
                  Scaled Ratio (1:4 base)
                </p>
                <p className="mt-1 text-2xl font-semibold text-[#20242C]">
                  {batches} : {batches * 4}
                </p>
              </div>
              <div className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-4">
                <p className="text-xs text-[#5A5852]">
                  Unit Rate ($1.50 per 1 item)
                </p>
                <p className="mt-1 text-2xl font-semibold text-[#873D48]">
                  ${(batches * 1.5).toFixed(2)} for {batches} item
                  {batches === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="ratio-batches"
                className="block text-xs font-semibold text-[#20242C]"
              >
                Number of Batches / Items:{' '}
                <span className="text-[#873D48]">{batches}</span>
              </label>
              <input
                id="ratio-batches"
                type="range"
                min={1}
                max={6}
                step={1}
                value={batches}
                onChange={(e) => setBatches(Number(e.target.value))}
                className="mt-2 w-full accent-[#873D48]"
              />
            </div>
          </div>
        )}
      </div>
      )}

      {/* Reference Visual Diagram */}
      {(mode === 'visual' || mode === 'both') && (
      <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
          Concept Diagram
        </p>
        <p className="mt-1 text-sm text-[#20242C]">{visualContent.caption}</p>

        <div className="mt-3">
          {visualContent.diagramType === 'fraction-bar' && (
            <div
              role="img"
              aria-label="Fraction bar divided into 5 equal parts with 2 parts shaded to represent two fifths"
              className="grid grid-cols-5 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-2"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className={`flex h-10 items-center justify-center rounded text-xs font-semibold ${
                    n <= 2
                      ? 'bg-[#873D48] text-[#FFFEFA]'
                      : 'bg-[#FFFEFA] text-[#5A5852]'
                  }`}
                >
                  1/5
                </div>
              ))}
            </div>
          )}
          {visualContent.diagramType === 'equivalent-split' && (
            <div
              role="img"
              aria-label="Two aligned fraction bars showing 1 out of 3 parts shaded on top and 2 out of 6 parts shaded below"
              className="space-y-2"
            >
              <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
                <div className="flex h-8 items-center justify-center rounded bg-[#873D48] text-xs font-semibold text-[#FFFEFA]">
                  1/3
                </div>
                <div className="h-8 rounded bg-[#FFFEFA]" />
                <div className="h-8 rounded bg-[#FFFEFA]" />
              </div>
              <div className="grid grid-cols-6 gap-1 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className={`flex h-8 items-center justify-center rounded text-xs font-semibold ${
                      n <= 2
                        ? 'bg-[#873D48] text-[#FFFEFA]'
                        : 'bg-[#FFFEFA] text-[#5A5852]'
                    }`}
                  >
                    1/6
                  </div>
                ))}
              </div>
            </div>
          )}
          {visualContent.diagramType === 'compare-bars' && (
            <div
              role="img"
              aria-label="Comparison of two equal-length fraction bars: 3 out of 8 shaded and 2 out of 3 shaded"
              className="space-y-2"
            >
              <div className="grid grid-cols-8 gap-1 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <div
                    key={n}
                    className={`h-7 rounded ${
                      n <= 3 ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                    }`}
                  />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className={`h-7 rounded ${
                      n <= 2 ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
          {visualContent.diagramType === 'ratio-grid' && (
            <div
              role="img"
              aria-label="Ratio diagram showing 1 accent block compared to 4 base blocks (1:4)"
              className="grid grid-cols-5 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-2"
            >
              <div className="flex h-10 items-center justify-center rounded bg-[#873D48] text-xs font-semibold text-[#FFFEFA]">
                1
              </div>
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="flex h-10 items-center justify-center rounded bg-[#FFFEFA] text-xs font-semibold text-[#5A5852]"
                >
                  Base
                </div>
              ))}
            </div>
          )}
          {visualContent.diagramType === 'unit-rate' && (
            <div
              role="img"
              aria-label="Unit rate diagram splitting $6.00 equally across 4 items, showing $1.50 per 1 item"
              className="grid grid-cols-4 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-2"
            >
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="flex h-12 flex-col items-center justify-center rounded bg-[#FFFEFA] text-xs font-semibold text-[#20242C]"
                >
                  <span className="text-[#873D48]">Item {n}</span>
                  <span>$1.50</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      )}
    </div>
  );
};
