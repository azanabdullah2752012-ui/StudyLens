import React, { useEffect, useState } from 'react';
import { Volume2, Square, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { FORMAT_LABELS, scoreAssessment } from '../engine/adaptiveEngine';
import type { AssessmentResponse, FormatWeights, LearningFormat } from '../types/learning';
import { isSpeechSupported, speakText, stopSpeech } from '../utils/speech';

interface AssessmentFlowProps {
  onComplete: (weights: FormatWeights) => void;
  onCancel?: () => void;
}

const CLARITY_LABELS = [
  '1 — Confusing',
  '2 — Slightly unclear',
  '3 — Okay',
  '4 — Clear',
  '5 — Very clear',
];

export const AssessmentFlow: React.FC<AssessmentFlowProps> = ({
  onComplete,
  onCancel,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, AssessmentResponse>>({});

  // Step-specific local state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [clarity, setClarity] = useState<number>(4);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [interactiveParts, setInteractiveParts] = useState<number>(2);
  const [preferredFormat, setPreferredFormat] = useState<LearningFormat>('visual');

  const totalSteps = 5;
  const speechAvailable = isSpeechSupported();

  useEffect(() => {
    return () => stopSpeech();
  }, [stepIndex]);

  const handleToggleAudio = (script: string) => {
    if (isPlayingAudio) {
      stopSpeech();
      setIsPlayingAudio(false);
    } else {
      const started = speakText(script, {
        onEnd: () => setIsPlayingAudio(false),
        onError: () => setIsPlayingAudio(false),
      });
      setIsPlayingAudio(started);
    }
  };

  const saveCurrentAndAdvance = () => {
    stopSpeech();
    setIsPlayingAudio(false);

    let currentResponse: AssessmentResponse;

    if (stepIndex === 0) {
      currentResponse = {
        stepId: 'text-sample',
        formatTested: 'text',
        isCorrect: selectedOption === 1,
        clarityRating: clarity,
      };
    } else if (stepIndex === 1) {
      currentResponse = {
        stepId: 'visual-sample',
        formatTested: 'visual',
        isCorrect: selectedOption === 0,
        clarityRating: clarity,
      };
    } else if (stepIndex === 2) {
      currentResponse = {
        stepId: 'audio-sample',
        formatTested: 'audio',
        isCorrect: selectedOption === 2,
        clarityRating: clarity,
      };
    } else if (stepIndex === 3) {
      currentResponse = {
        stepId: 'interactive-sample',
        formatTested: 'interactive',
        isCorrect: interactiveParts === 3,
        clarityRating: clarity,
      };
    } else {
      currentResponse = {
        stepId: 'reflection',
        formatTested: preferredFormat,
        isCorrect: null,
        clarityRating: 5,
        preferredFormat,
      };
    }

    const updated = {
      ...responses,
      [currentResponse.stepId]: currentResponse,
    };
    setResponses(updated);

    if (stepIndex < totalSteps - 1) {
      setStepIndex(stepIndex + 1);
      setSelectedOption(null);
      setClarity(4);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      const weights = scoreAssessment(Object.values(updated));
      window.scrollTo({ top: 0, behavior: 'auto' });
      onComplete(weights);
    }
  };

  const canProceed =
    stepIndex === 3 || stepIndex === 4 || selectedOption !== null;

  return (
    <section
      aria-label="Learning Preferences Assessment"
      className="mx-auto max-w-2xl rounded-xl border border-[#D8D0C3] bg-[#FFFEFA] p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#D8D0C3] pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#873D48]">
            Step {stepIndex + 1} of {totalSteps}
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#20242C]">
            Discover How You Learn Best
          </h2>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              onCancel();
            }}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-[#5A5852] transition-colors hover:bg-[#E7E0D3]/60 hover:text-[#20242C]"
          >
            Exit
          </button>
        )}
      </div>

      {/* Progress bar */}
      <div
        className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-[#E7E0D3]"
        role="progressbar"
        aria-valuenow={stepIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
      >
        <div
          className="h-full rounded-full bg-[#873D48] transition-all duration-300"
          style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step 1: Text Format */}
      {stepIndex === 0 && (
        <div className="space-y-5">
          <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5">
            <span className="inline-block rounded border border-[#873D48]/30 bg-[#FFFEFA] px-2.5 py-0.5 text-xs font-semibold text-[#873D48]">
              Format 1 · Structured Text
            </span>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-[#20242C]">
              A <strong>ratio</strong> compares two quantities. If a class has{' '}
              <strong>3 tablets</strong> for every <strong>6 students</strong>,
              the ratio of tablets to students is <strong>3:6</strong>, which
              simplifies to <strong>1:2</strong> (1 tablet per 2 students).
            </p>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#20242C]">
              Quick check: If a recipe uses 2 cups of flour for every 4 cups of
              water, what is the simplified ratio?
            </legend>
            {['2:1', '1:2', '4:2'].map((opt, idx) => (
              <label
                key={opt}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 text-sm transition-colors ${
                  selectedOption === idx
                    ? 'border-[#873D48] bg-[#873D48]/8 font-medium text-[#20242C]'
                    : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C] hover:bg-[#F6F2E9]'
                }`}
              >
                <input
                  type="radio"
                  name="step0"
                  checked={selectedOption === idx}
                  onChange={() => setSelectedOption(idx)}
                  className="h-4 w-4 accent-[#873D48]"
                />
                <span>{opt}</span>
              </label>
            ))}
          </fieldset>
        </div>
      )}

      {/* Step 2: Visual Format */}
      {stepIndex === 1 && (
        <div className="space-y-5">
          <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5">
            <span className="inline-block rounded border border-[#873D48]/30 bg-[#FFFEFA] px-2.5 py-0.5 text-xs font-semibold text-[#873D48]">
              Format 2 · Visual Diagram
            </span>
            <p className="mt-2 text-sm text-[#5A5852]">
              Notice how the shaded area stays the same even when split into
              smaller equal parts:
            </p>
            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs font-medium text-[#5A5852]">
                  <span>1 / 2 shaded</span>
                  <span>50%</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
                  <div className="h-8 rounded bg-[#873D48]" />
                  <div className="h-8 rounded bg-[#FFFEFA]" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs font-medium text-[#5A5852]">
                  <span>2 / 4 shaded</span>
                  <span>50%</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
                  <div className="h-8 rounded bg-[#873D48]" />
                  <div className="h-8 rounded bg-[#873D48]" />
                  <div className="h-8 rounded bg-[#FFFEFA]" />
                  <div className="h-8 rounded bg-[#FFFEFA]" />
                </div>
              </div>
            </div>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#20242C]">
              Quick check: Which fraction covers the exact same amount as 1/2?
            </legend>
            {['3/6', '2/3', '1/4'].map((opt, idx) => (
              <label
                key={opt}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 text-sm transition-colors ${
                  selectedOption === idx
                    ? 'border-[#873D48] bg-[#873D48]/8 font-medium text-[#20242C]'
                    : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C] hover:bg-[#F6F2E9]'
                }`}
              >
                <input
                  type="radio"
                  name="step1"
                  checked={selectedOption === idx}
                  onChange={() => setSelectedOption(idx)}
                  className="h-4 w-4 accent-[#873D48]"
                />
                <span>{opt}</span>
              </label>
            ))}
          </fieldset>
        </div>
      )}

      {/* Step 3: Audio Format */}
      {stepIndex === 2 && (
        <div className="space-y-5">
          <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5">
            <span className="inline-block rounded border border-[#873D48]/30 bg-[#FFFEFA] px-2.5 py-0.5 text-xs font-semibold text-[#873D48]">
              Format 3 · Audio Narration
            </span>
            <p className="mt-2 text-sm text-[#5A5852]">
              Listen to this short explanation of how percentages connect to
              fractions.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {speechAvailable ? (
                <button
                  type="button"
                  onClick={() =>
                    handleToggleAudio(
                      'Percent means per one hundred. So twenty-five percent means twenty-five out of one hundred, which simplifies to one quarter, or one fourth.'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-4 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
                >
                  {isPlayingAudio ? (
                    <>
                      <Square className="h-4 w-4" /> Stop Audio
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" /> Play Explanation
                    </>
                  )}
                </button>
              ) : (
                <p className="rounded-md border border-[#C5A46D] bg-[#FFFEFA] px-3 py-2 text-xs text-[#20242C]">
                  Browser text-to-speech is not supported here. Read the
                  transcript below:
                </p>
              )}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#5A5852]">
              Transcript: &ldquo;Percent means per one hundred. So 25% means 25
              out of 100, which simplifies to one quarter (1/4).&rdquo;
            </p>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#20242C]">
              Quick check: What does &ldquo;percent&rdquo; literally mean?
            </legend>
            {['Out of ten', 'Out of fifty', 'Out of one hundred'].map(
              (opt, idx) => (
                <label
                  key={opt}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 text-sm transition-colors ${
                    selectedOption === idx
                      ? 'border-[#873D48] bg-[#873D48]/8 font-medium text-[#20242C]'
                      : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C] hover:bg-[#F6F2E9]'
                  }`}
                >
                  <input
                    type="radio"
                    name="step2"
                    checked={selectedOption === idx}
                    onChange={() => setSelectedOption(idx)}
                    className="h-4 w-4 accent-[#873D48]"
                  />
                  <span>{opt}</span>
                </label>
              )
            )}
          </fieldset>
        </div>
      )}

      {/* Step 4: Interactive Format */}
      {stepIndex === 3 && (
        <div className="space-y-5">
          <div className="rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-5">
            <span className="inline-block rounded border border-[#873D48]/30 bg-[#FFFEFA] px-2.5 py-0.5 text-xs font-semibold text-[#873D48]">
              Format 4 · Interactive Practice
            </span>
            <p className="mt-2 text-sm font-medium text-[#20242C]">
              Use the slider to shade exactly <strong>3/4</strong> of the bar:
            </p>

            <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-lg border border-[#D8D0C3] bg-[#E7E0D3] p-1.5">
              {[1, 2, 3, 4].map((part) => (
                <div
                  key={part}
                  className={`h-10 rounded transition-colors ${
                    part <= interactiveParts ? 'bg-[#873D48]' : 'bg-[#FFFEFA]'
                  }`}
                />
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <label
                htmlFor="assess-slider"
                className="whitespace-nowrap text-sm font-medium text-[#5A5852]"
              >
                Shaded parts: <strong className="text-[#20242C]">{interactiveParts} / 4</strong>
                {interactiveParts === 3 && (
                  <span className="ml-2 text-xs font-semibold text-[#873D48]">
                    Target matched!
                  </span>
                )}
              </label>
              <input
                id="assess-slider"
                type="range"
                min={0}
                max={4}
                step={1}
                value={interactiveParts}
                onChange={(e) => setInteractiveParts(Number(e.target.value))}
                className="w-40 accent-[#873D48]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Reflection */}
      {stepIndex === 4 && (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[#5A5852]">
            Which format felt most natural to start with? Remember, this is just
            a starting point—StudyLens adapts as you learn, and you can switch
            formats anytime.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(['text', 'visual', 'audio', 'interactive'] as LearningFormat[]).map(
              (fmt) => (
                <button
                  key={fmt}
                  type="button"
                  aria-pressed={preferredFormat === fmt}
                  onClick={() => setPreferredFormat(fmt)}
                  className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
                    preferredFormat === fmt
                      ? 'border-[#873D48] bg-[#873D48]/8'
                      : 'border-[#D8D0C3] bg-[#FFFEFA] hover:bg-[#F6F2E9]'
                  }`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      preferredFormat === fmt
                        ? 'text-[#873D48]'
                        : 'text-[#D8D0C3]'
                    }`}
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#20242C]">
                      {FORMAT_LABELS[fmt]}
                    </div>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* Clarity Rating for Steps 1-4 */}
      {stepIndex < 4 && (
        <div className="mt-6 rounded-lg border border-[#D8D0C3] bg-[#F6F2E9] p-4">
          <label
            htmlFor="clarity-range"
            className="block text-sm font-medium text-[#20242C]"
          >
            How clear was this explanation format for you?{' '}
            <span className="font-semibold text-[#873D48]">
              {CLARITY_LABELS[clarity - 1]}
            </span>
          </label>
          <input
            id="clarity-range"
            type="range"
            min={1}
            max={5}
            step={1}
            value={clarity}
            onChange={(e) => setClarity(Number(e.target.value))}
            className="mt-2 w-full accent-[#873D48]"
          />
        </div>
      )}

      {/* Footer Navigation */}
      <div className="mt-6 flex items-center justify-between pt-2">
        <button
          type="button"
          disabled={stepIndex === 0}
          onClick={() => {
            stopSpeech();
            setIsPlayingAudio(false);
            setStepIndex((i) => Math.max(0, i - 1));
          }}
          className="inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium text-[#5A5852] transition-colors hover:bg-[#E7E0D3]/60 hover:text-[#20242C] disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <button
          type="button"
          disabled={!canProceed}
          onClick={saveCurrentAndAdvance}
          className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {stepIndex === totalSteps - 1 ? 'Build My Profile' : 'Continue'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
