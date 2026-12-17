import React from 'react';

interface FractionProps {
  numerator: string | number;
  denominator: string | number;
}

export const StackedFraction: React.FC<FractionProps> = ({
  numerator,
  denominator,
}) => (
  <span
    aria-label={`${numerator} over ${denominator}`}
    className="inline-flex flex-col items-center align-middle font-editorial text-lg leading-none text-[#20242C]"
  >
    <span className="border-b border-[#20242C] px-1 pb-0.5 text-center">
      {numerator}
    </span>
    <span className="px-1 pt-0.5 text-center">{denominator}</span>
  </span>
);

export const ConceptEquationStrip: React.FC<{ conceptId: string }> = ({
  conceptId,
}) => {
  if (conceptId === 'concept-1-parts') {
    return (
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] px-4 py-3">
        <div className="flex items-center gap-2.5 text-lg font-medium text-[#20242C]">
          <StackedFraction numerator="2" denominator="5" />
          <span className="text-sm text-[#5A5852]">=</span>
          <span className="text-sm text-[#5A5852]">
            2 selected parts of 5 equal parts
          </span>
        </div>
      </div>
    );
  }

  if (conceptId === 'concept-2-equivalent') {
    return (
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] px-4 py-3">
        <div className="flex items-center gap-3">
          <StackedFraction numerator="1" denominator="2" />
          <span className="text-base text-[#5A5852]">=</span>
          <StackedFraction numerator="2" denominator="4" />
          <span className="text-base text-[#5A5852]">=</span>
          <StackedFraction numerator="3" denominator="6" />
        </div>
        <span className="text-xs text-[#5A5852]">
          Same proportion, smaller equal parts
        </span>
      </div>
    );
  }

  if (conceptId === 'concept-3-comparing') {
    return (
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] px-4 py-3">
        <div className="flex items-center gap-3">
          <StackedFraction numerator="3" denominator="8" />
          <span className="text-base font-semibold text-[#873D48]">&lt;</span>
          <StackedFraction numerator="1" denominator="2" />
          <span className="text-base font-semibold text-[#873D48]">&lt;</span>
          <StackedFraction numerator="2" denominator="3" />
        </div>
        <span className="text-xs text-[#5A5852]">
          Benchmarking against 1/2
        </span>
      </div>
    );
  }

  return null;
};
