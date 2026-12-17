import React, { useEffect, useState } from 'react';
import {
  Volume2,
  Square,
  Pause,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type {
  AudioSpokenCheck,
  AudioTutorSegment,
} from '../../data/audioScripts/equivalentFractionsAudio';
import { defaultVoiceProvider } from '../../services/voice/BrowserSpeechProvider';
import type {
  VoiceInfo,
  VoicePlaybackStatus,
} from '../../services/voice/VoiceProvider';

interface AudioSegmentLessonProps {
  title: string;
  subtitle: string;
  segments: AudioTutorSegment[];
  check: AudioSpokenCheck;
  radioGroupName: string;
}

export const AudioSegmentLesson: React.FC<AudioSegmentLessonProps> = ({
  title,
  subtitle,
  segments,
  check,
  radioGroupName,
}) => {
  const [activeSegIdx, setActiveSegIdx] = useState<number>(0);
  const [status, setStatus] = useState<VoicePlaybackStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState(1.0);
  const [spokenChoice, setSpokenChoice] = useState<number | null>(null);
  const [checkedSpoken, setCheckedSpoken] = useState(false);
  const [voiceInfo, setVoiceInfo] = useState<VoiceInfo>(() =>
    defaultVoiceProvider.getVoiceInfo('en-US')
  );

  const speechAvailable = defaultVoiceProvider.isSupported();
  const activeSegment = segments[activeSegIdx] ?? segments[0];

  useEffect(() => {
    setActiveSegIdx(0);
    setSpokenChoice(null);
    setCheckedSpoken(false);
    setErrorMessage(null);
    defaultVoiceProvider.stop();
  }, [segments]);

  useEffect(() => {
    if (!speechAvailable) return;
    const refreshVoices = () => {
      setVoiceInfo(defaultVoiceProvider.getVoiceInfo('en-US'));
    };
    refreshVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.(
        'voiceschanged',
        refreshVoices
      );
      defaultVoiceProvider.stop();
    };
  }, [speechAvailable]);

  const speakScript = (script: string, rate: number) => {
    setErrorMessage(null);
    defaultVoiceProvider.speak(script, {
      rate,
      lang: 'en-US',
      onStatusChange: (next) => setStatus(next),
      onEnd: () => setStatus('idle'),
      onError: (msg) => {
        setStatus('error');
        setErrorMessage(msg);
      },
    });
  };

  const playSegment = (idx: number, rate: number) => {
    setActiveSegIdx(idx);
    speakScript(segments[idx].script, rate);
  };

  const handleStop = () => {
    defaultVoiceProvider.stop();
    setStatus('idle');
  };

  const handlePauseResume = () => {
    if (status === 'playing') defaultVoiceProvider.pause();
    else if (status === 'paused') defaultVoiceProvider.resume();
  };

  const handleReplay = () => {
    setErrorMessage(null);
    const replayed = defaultVoiceProvider.replay({
      rate: speechRate,
      lang: 'en-US',
      onStatusChange: (next) => setStatus(next),
      onEnd: () => setStatus('idle'),
      onError: (msg) => {
        setStatus('error');
        setErrorMessage(msg);
      },
    });
    if (!replayed) playSegment(activeSegIdx, speechRate);
  };

  const isPlayingOrPaused =
    status === 'playing' || status === 'paused' || status === 'loading';
  const isCorrect = spokenChoice === check.correctIndex;

  return (
    <div className="max-w-prose space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
          Audio Tutor Walkthrough
        </p>
        <h2 className="mt-1 text-xl font-semibold text-[#20242C]">{title}</h2>
        <p className="mt-1 text-sm text-[#5A5852]">{subtitle}</p>
      </div>

      {/* Segment Selector */}
      <div className="space-y-2">
        {segments.map((seg, idx) => {
          const isSelected = idx === activeSegIdx;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => {
                handleStop();
                setActiveSegIdx(idx);
              }}
              className={`flex w-full items-center justify-between rounded-md border px-4 py-3 text-left text-sm transition-colors ${
                isSelected
                  ? 'border-[#873D48] bg-[#FFFEFA] font-semibold text-[#20242C]'
                  : 'border-[#D8D0C3] bg-[#F6F2E9] text-[#5A5852] hover:border-[#873D48]'
              }`}
            >
              <span>{seg.title}</span>
              <span className="text-xs text-[#716F69]">
                {seg.durationHint}
              </span>
            </button>
          );
        })}
      </div>

      {/* Player & Read-Along Transcript */}
      <div className="space-y-4 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-5">
        <div className="flex flex-wrap items-center gap-2.5">
          {speechAvailable ? (
            <>
              <button
                type="button"
                onClick={() =>
                  isPlayingOrPaused
                    ? handleStop()
                    : playSegment(activeSegIdx, speechRate)
                }
                className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-4 py-2 text-sm font-semibold text-[#FFFEFA] hover:bg-[#6F303A]"
              >
                {status === 'loading' ? (
                  <>Preparing...</>
                ) : isPlayingOrPaused ? (
                  <>
                    <Square className="h-4 w-4" /> Stop
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" /> Play Segment
                  </>
                )}
              </button>

              {(status === 'playing' || status === 'paused') && (
                <button
                  type="button"
                  onClick={handlePauseResume}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D0C3] bg-[#F6F2E9] px-3 py-2 text-sm font-semibold text-[#20242C]"
                >
                  {status === 'paused' ? (
                    <>
                      <Play className="h-4 w-4" /> Resume
                    </>
                  ) : (
                    <>
                      <Pause className="h-4 w-4" /> Pause
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay current segment"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D0C3] bg-[#F6F2E9] px-3 py-2 text-sm font-semibold text-[#20242C] hover:border-[#873D48]"
              >
                <RotateCcw className="h-4 w-4" /> Replay
              </button>

              <div className="flex items-center gap-1.5">
                {[0.9, 1.0, 1.15].map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={speechRate === r}
                    onClick={() => {
                      setSpeechRate(r);
                      if (isPlayingOrPaused) playSegment(activeSegIdx, r);
                    }}
                    className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-semibold ${
                      speechRate === r
                        ? 'bg-[#873D48] text-[#FFFEFA]'
                        : 'border border-[#D8D0C3] bg-[#F6F2E9] text-[#5A5852]'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="text-xs text-[#5A5852]">
              Speech synthesis is unavailable in this browser; use the
              read-along transcript below.
            </p>
          )}
        </div>

        <p className="text-[11px] text-[#716F69]">
          Provider: {voiceInfo.providerName} · Voice: {voiceInfo.voiceName}
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-md border border-amber-700/30 bg-amber-50 px-3 py-2 text-xs text-amber-950"
          >
            {errorMessage} — You can still read the transcript below.
          </div>
        )}

        <div className="border-t border-[#D8D0C3] pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Read-Along Transcript
          </p>
          <p className="mt-2 text-base leading-relaxed text-[#20242C]">
            {activeSegment.script}
          </p>
        </div>

        {activeSegment.pausePrompt && (
          <div className="border-l-2 border-[#C5A46D] bg-[#F6F2E9] py-2.5 pr-3 pl-3.5 text-xs text-[#20242C]">
            <strong>Intentional Pause:</strong> {activeSegment.pausePrompt}
          </div>
        )}
      </div>

      {/* Spoken Check & Tutor Debrief */}
      <section className="space-y-3 border-t border-[#D8D0C3] pt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
          Spoken Check
        </p>
        <h3 className="text-lg font-semibold text-[#20242C]">{check.prompt}</h3>

        <div className="space-y-2">
          {check.options.map((opt, idx) => (
            <label
              key={opt}
              className={`flex cursor-pointer items-center gap-3 rounded-md border p-3.5 text-sm ${
                spokenChoice === idx
                  ? 'border-[#873D48] bg-[#FFFEFA] font-medium'
                  : 'border-[#D8D0C3] bg-[#FFFEFA]/70'
              }`}
            >
              <input
                type="radio"
                name={radioGroupName}
                checked={spokenChoice === idx}
                onChange={() => {
                  setSpokenChoice(idx);
                  setCheckedSpoken(false);
                }}
                className="h-4 w-4 accent-[#873D48]"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>

        <button
          type="button"
          disabled={spokenChoice === null}
          onClick={() => setCheckedSpoken(true)}
          className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] hover:bg-[#6F303A] disabled:opacity-40"
        >
          Hear Tutor Debrief
        </button>

        {checkedSpoken && spokenChoice !== null && (
          <div aria-live="polite" className="space-y-3">
            <div
              className={`flex items-start gap-2.5 rounded-md border p-4 text-sm ${
                isCorrect
                  ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                  : 'border-amber-700/30 bg-amber-50 text-amber-950'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              )}
              <p>
                {isCorrect ? check.correctResponse : check.incorrectResponse}
              </p>
            </div>

            {!isCorrect && (
              <div className="space-y-2.5 border-l-2 border-[#873D48] bg-[#FFFEFA] py-3 pr-4 pl-4 text-sm">
                <p className="font-semibold text-[#873D48]">
                  {check.alternateAnalogyTitle}
                </p>
                <p className="leading-relaxed text-[#20242C]">
                  {check.alternateAnalogyScript}
                </p>
                {speechAvailable && (
                  <button
                    type="button"
                    onClick={() =>
                      speakScript(check.alternateAnalogyScript, speechRate)
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#873D48] bg-[#F6F2E9] px-3 py-1.5 text-xs font-semibold text-[#873D48] hover:bg-[#873D48] hover:text-[#FFFEFA]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Listen to Alternate Analogy
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
