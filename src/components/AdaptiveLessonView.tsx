import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  SlidersHorizontal,
  Volume2,
  FileText,
  CheckSquare,
  Square,
  Pause,
  Play,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Award,
  Maximize2,
  Minimize2,
  Bookmark,
  Lightbulb,
  ChevronRight,
  PenLine,
  Layers,
  Eye,
} from 'lucide-react';
import {
  FORMAT_LABELS,
  getRecommendedFormats,
  getStudioRecommendation,
  type StudioArea,
} from '../engine/adaptiveEngine';
import type {
  ComprehensionQuestion,
  ConceptStep,
  LanguageCode,
  LearningFormat,
  LearningProfile,
  LearningSignal,
  Lesson,
  RemediationModule,
} from '../types/learning';
import {
  isSpeechSupported,
  pauseSpeech,
  resumeSpeech,
  speakText,
  stopSpeech,
} from '../utils/speech';
import { ConceptEquationStrip } from './FractionDisplay';
import { ComparingAudioLesson } from './lessons/comparing/ComparingAudioLesson';
import { ComparingInteractiveLesson } from './lessons/comparing/ComparingInteractiveLesson';
import { ComparingVisualLesson } from './lessons/comparing/ComparingVisualLesson';
import { AudioEquivalentLesson } from './lessons/equivalent/AudioEquivalentLesson';
import { InteractiveEquivalentLesson } from './lessons/equivalent/InteractiveEquivalentLesson';
import { TextualEquivalentLesson } from './lessons/equivalent/TextualEquivalentLesson';
import { VisualEquivalentLesson } from './lessons/equivalent/VisualEquivalentLesson';
import { PartsAudioLesson } from './lessons/parts/PartsAudioLesson';
import { PartsInteractiveLesson } from './lessons/parts/PartsInteractiveLesson';
import { PartsVisualLesson } from './lessons/parts/PartsVisualLesson';
import { ExploreWorkspace } from './studio/ExploreWorkspace';
import { StudyNotesPanel } from './studio/StudyNotesPanel';

type ClassroomTab = StudioArea | 'visual' | 'combined';

interface AdaptiveLessonViewProps {
  lesson: Lesson;
  profile: LearningProfile;
  language: LanguageCode;
  distractionFree: boolean;
  requestedConceptId?: string | null;
  onClearRequestedConcept?: () => void;
  onToggleDistractionFree: () => void;
  onUpdatePersonalNote: (conceptId: string, note: string) => void;
  onToggleBookmark: (conceptId: string) => void;
  onRecordConceptResult: (input: {
    lessonId: string;
    conceptId: string;
    conceptTitle: string;
    formatUsed: LearningFormat;
    isCorrect: boolean;
    clarityRating: number;
    isMastery: boolean;
    practiceCorrectCount: number;
    practiceTotalCount: number;
    questionType: 'application' | 'reasoning' | 'mastery';
  }) => {
    summary: string;
    signal: LearningSignal;
    recommendedFormat: LearningFormat;
    isPersistentFailure: boolean;
  };
  onOpenProfile: () => void;
  onOpenProgress: () => void;
}

const CLASSROOM_TABS: {
  id: ClassroomTab;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'learn', label: 'Learn', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'visual', label: 'Visual', icon: <Eye className="h-4 w-4" /> },
  {
    id: 'explore',
    label: 'Explore',
    icon: <SlidersHorizontal className="h-4 w-4" />,
  },
  { id: 'listen', label: 'Listen', icon: <Volume2 className="h-4 w-4" /> },
  {
    id: 'combined',
    label: 'Combined',
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: 'notes',
    label: 'Study Notes',
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: 'practice',
    label: 'Practice',
    icon: <CheckSquare className="h-4 w-4" />,
  },
];

function tabToFormat(tab: ClassroomTab): LearningFormat {
  if (tab === 'explore') return 'interactive';
  if (tab === 'listen') return 'audio';
  if (tab === 'visual' || tab === 'combined') return 'visual';
  return 'text';
}

function formatToDefaultTab(fmt: LearningFormat): ClassroomTab {
  if (fmt === 'interactive') return 'explore';
  if (fmt === 'visual') return 'visual';
  if (fmt === 'audio') return 'listen';
  return 'learn';
}

export const AdaptiveLessonView: React.FC<AdaptiveLessonViewProps> = ({
  lesson,
  profile,
  language,
  distractionFree,
  requestedConceptId,
  onClearRequestedConcept,
  onToggleDistractionFree,
  onUpdatePersonalNote,
  onToggleBookmark,
  onRecordConceptResult,
  onOpenProfile,
  onOpenProgress,
}) => {
  const recommendedOrder = getRecommendedFormats(
    profile.weights,
    profile.formatStats
  );
  const progress = profile.lessonProgress[lesson.id];
  const initialIndex = progress
    ? Math.min(progress.currentConceptIndex, lesson.concepts.length - 1)
    : 0;

  const [conceptIndex, setConceptIndex] = useState(initialIndex);
  const [activeArea, setActiveArea] = useState<ClassroomTab>(() =>
    formatToDefaultTab(recommendedOrder[0])
  );
  const [lastStudiedFormat, setLastStudiedFormat] = useState<LearningFormat>(
    () => recommendedOrder[0]
  );

  // Track the actual teaching format used before opening Practice
  useEffect(() => {
    if (activeArea === 'learn') setLastStudiedFormat('text');
    else if (activeArea === 'visual') setLastStudiedFormat('visual');
    else if (activeArea === 'explore') setLastStudiedFormat('interactive');
    else if (activeArea === 'listen') setLastStudiedFormat('audio');
    else if (activeArea === 'combined') setLastStudiedFormat(recommendedOrder[0]);
  }, [activeArea]);

  // Synchronized sentence-by-sentence Audio Narration state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(
    null
  );
  const playbackSessionRef = useRef(0);

  const tabRefs = useRef<Record<ClassroomTab, HTMLButtonElement | null>>({
    learn: null,
    visual: null,
    explore: null,
    listen: null,
    combined: null,
    notes: null,
    practice: null,
  });

  // Practice + Mastery state
  const concept: ConceptStep = lesson.concepts[conceptIndex];
  const transcriptSentences = useMemo(
    () =>
      concept.audioContent.script
        .split(/(?<=[.!?])\s+/)
        .filter((s) => s.trim().length > 0),
    [concept.audioContent.script]
  );

  const allQuestions: ComprehensionQuestion[] = [
    ...concept.practiceQuestions,
    concept.masteryQuestion,
  ];
  const [questionIndex, setQuestionIndex] = useState(0);
  const [practiceCorrectCount, setPracticeCorrectCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [clarityRating, setClarityRating] = useState<number>(4);
  const [submittedResult, setSubmittedResult] = useState<{
    isCorrect: boolean;
    adaptationSummary: string;
    signal: LearningSignal;
    recommendedFormat: LearningFormat;
    needsRemediation: boolean;
    isLastConcept: boolean;
    isMastery: boolean;
  } | null>(null);

  // Targeted Remediation state (max 1 cycle per question)
  const [remediationActive, setRemediationActive] = useState<{
    module: RemediationModule;
    recommendedFormat: LearningFormat;
  } | null>(null);
  const [remediationChoice, setRemediationChoice] = useState<number | null>(
    null
  );
  const [remediationSubmitted, setRemediationSubmitted] = useState(false);
  const [remediationCompletedForQ, setRemediationCompletedForQ] =
    useState(false);

  const completedIds = progress?.completedConcepts ?? [];
  const masteredIds = progress?.masteredConcepts ?? [];
  const isCompletedInStorage = completedIds.length >= lesson.concepts.length;
  const [reviewMode, setReviewMode] = useState(false);
  const [awaitingFinishClick, setAwaitingFinishClick] = useState(false);

  const lessonFinished =
    isCompletedInStorage && !reviewMode && !awaitingFinishClick;

  const currentQuestion =
    allQuestions[Math.min(questionIndex, allQuestions.length - 1)];
  const speechAvailable = isSpeechSupported();

  const lastEvent = profile.adaptationHistory[0];
  const lastSignal = lastEvent?.signal;
  const isConceptMastered = masteredIds.includes(concept.id);
  const studioRec = getStudioRecommendation({
    weights: profile.weights,
    formatStats: profile.formatStats,
    lastSignal,
    isConceptMastered,
  });

  const isBookmarked = profile.bookmarkedConcepts.includes(concept.id);
  const personalNote = profile.personalNotes[concept.id] ?? '';
  const completionPct = Math.round(
    (completedIds.length / lesson.concepts.length) * 100
  );

  useEffect(() => {
    if (!requestedConceptId) return;
    const targetIdx = lesson.concepts.findIndex(
      (c) => c.id === requestedConceptId
    );
    if (targetIdx !== -1) {
      setReviewMode(true);
      setAwaitingFinishClick(false);
      setConceptIndex(targetIdx);
      setActiveArea(formatToDefaultTab(recommendedOrder[0]));
    }
    onClearRequestedConcept?.();
  }, [requestedConceptId, lesson.concepts, onClearRequestedConcept]);

  useEffect(() => {
    playbackSessionRef.current += 1;
    setQuestionIndex(0);
    setPracticeCorrectCount(0);
    setSelectedOption(null);
    setClarityRating(4);
    setSubmittedResult(null);
    setRemediationActive(null);
    setRemediationChoice(null);
    setRemediationSubmitted(false);
    setRemediationCompletedForQ(false);
    stopSpeech();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIdx(null);
  }, [conceptIndex, lesson.id]);

  useEffect(() => {
    return () => {
      playbackSessionRef.current += 1;
      stopSpeech();
    };
  }, []);

  const speakSentenceAt = (idx: number, rate: number, sessionId: number) => {
    if (sessionId !== playbackSessionRef.current) return;
    if (idx >= transcriptSentences.length) {
      setIsPlaying(false);
      setIsPaused(false);
      setActiveSentenceIdx(null);
      return;
    }

    setActiveSentenceIdx(idx);
    const ok = speakText(transcriptSentences[idx], {
      rate,
      lang: 'en-US',
      onEnd: () => {
        if (sessionId === playbackSessionRef.current) {
          speakSentenceAt(idx + 1, rate, sessionId);
        }
      },
      onError: () => {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveSentenceIdx(null);
      },
    });
    if (!ok) {
      setIsPlaying(false);
      setActiveSentenceIdx(null);
    }
  };

  const handleToggleAudio = () => {
    playbackSessionRef.current += 1;
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
      setIsPaused(false);
      setActiveSentenceIdx(null);
    } else {
      const sessionId = playbackSessionRef.current;
      setIsPlaying(true);
      setIsPaused(false);
      speakSentenceAt(0, speechRate, sessionId);
    }
  };

  const handlePauseResume = () => {
    if (!isPlaying) return;
    if (isPaused) {
      resumeSpeech();
      setIsPaused(false);
    } else {
      pauseSpeech();
      setIsPaused(true);
    }
  };

  const handleRateChange = (rate: number) => {
    setSpeechRate(rate);
    if (isPlaying) {
      playbackSessionRef.current += 1;
      const startIdx = activeSentenceIdx ?? 0;
      setIsPaused(false);
      speakSentenceAt(startIdx, rate, playbackSessionRef.current);
    }
  };

  const handleCheckSubmit = () => {
    if (selectedOption === null) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    const isMastery = currentQuestion.type === 'mastery';
    const isLastConcept = conceptIndex === lesson.concepts.length - 1;

    const updatedPracticeCorrect =
      !isMastery && isCorrect ? practiceCorrectCount + 1 : practiceCorrectCount;
    if (!isMastery && isCorrect) {
      setPracticeCorrectCount(updatedPracticeCorrect);
    }

    if (isMastery && isCorrect && isLastConcept) {
      setAwaitingFinishClick(true);
    }

    const result = onRecordConceptResult({
      lessonId: lesson.id,
      conceptId: concept.id,
      conceptTitle: concept.title,
      formatUsed:
        activeArea === 'practice' || activeArea === 'notes'
          ? lastStudiedFormat
          : tabToFormat(activeArea),
      isCorrect,
      clarityRating,
      isMastery,
      practiceCorrectCount: updatedPracticeCorrect,
      practiceTotalCount: concept.practiceQuestions.length,
      questionType: currentQuestion.type,
    });

    const remediationSignals: LearningSignal[] = [
      'missing_prerequisite',
      'conceptual_misunderstanding',
      'representation_difficulty',
    ];
    const needsRemediation =
      !isCorrect &&
      !remediationCompletedForQ &&
      Boolean(concept.remediation) &&
      (remediationSignals.includes(result.signal) ||
        result.isPersistentFailure);

    setSubmittedResult({
      isCorrect,
      adaptationSummary: result.summary,
      signal: result.signal,
      recommendedFormat: result.recommendedFormat,
      needsRemediation,
      isLastConcept,
      isMastery,
    });
  };

  const handleStartRemediation = () => {
    if (!concept.remediation || !submittedResult) return;
    const usePrereq =
      submittedResult.signal === 'missing_prerequisite' ||
      submittedResult.signal === 'representation_difficulty';
    setRemediationActive({
      module: usePrereq
        ? concept.remediation.prerequisite
        : concept.remediation.conceptual,
      recommendedFormat: submittedResult.recommendedFormat,
    });
    setRemediationChoice(null);
    setRemediationSubmitted(false);
  };

  const handleResumeFromRemediation = () => {
    setRemediationActive(null);
    setRemediationChoice(null);
    setRemediationSubmitted(false);
    setRemediationCompletedForQ(true);
    if (submittedResult?.isMastery && !submittedResult.isCorrect) {
      handleRetryMastery();
    } else {
      handleNextStep();
    }
  };

  const handleRetryMastery = () => {
    setSelectedOption(null);
    setClarityRating(4);
    setSubmittedResult(null);
  };

  const handleNextStep = () => {
    if (questionIndex < allQuestions.length - 1) {
      setQuestionIndex((q) => q + 1);
      setSelectedOption(null);
      setClarityRating(4);
      setSubmittedResult(null);
      setRemediationCompletedForQ(false);
      return;
    }

    if (conceptIndex < lesson.concepts.length - 1) {
      setConceptIndex((c) => c + 1);
      setActiveArea(formatToDefaultTab(recommendedOrder[0]));
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      setAwaitingFinishClick(false);
      setReviewMode(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % CLASSROOM_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex =
        (currentIndex - 1 + CLASSROOM_TABS.length) % CLASSROOM_TABS.length;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = CLASSROOM_TABS[nextIndex].id;
      setActiveArea(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  };

  if (lessonFinished) {
    return (
      <section className="mx-auto max-w-2xl space-y-6 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-8 sm:p-10">
        <div className="text-center">
          <Award className="mx-auto h-10 w-10 text-[#C5A46D]" />
          <h2 className="mt-4 text-3xl font-semibold text-[#20242C]">
            Lesson Complete: {lesson.title}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5A5852]">
            You completed all {lesson.concepts.length} concepts. Your learning
            profile, personal notes, and mastery stats have been saved.
          </p>
        </div>

        <div className="border-y border-[#D8D0C3] py-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
            Key Takeaways for Revision
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#20242C]">
            {lesson.unitRevisionPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setReviewMode(true);
              setAwaitingFinishClick(false);
              setConceptIndex(0);
              setQuestionIndex(0);
              setActiveArea('learn');
            }}
            className="rounded-md border border-[#D8D0C3] bg-[#F6F2E9] px-4 py-2.5 text-sm font-semibold text-[#20242C] hover:border-[#873D48]"
          >
            Review in Classroom
          </button>
          <button
            type="button"
            onClick={onOpenProgress}
            className="rounded-md border border-[#D8D0C3] bg-[#F6F2E9] px-4 py-2.5 text-sm font-semibold text-[#20242C] hover:border-[#873D48]"
          >
            Progress &amp; Revision
          </button>
          <button
            type="button"
            onClick={onOpenProfile}
            className="rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] hover:bg-[#6F303A]"
          >
            View Updated Profile
          </button>
        </div>
      </section>
    );
  }

  const currentTabIdx = CLASSROOM_TABS.findIndex((t) => t.id === activeArea);
  const nextTab = CLASSROOM_TABS[currentTabIdx + 1];

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
      {/* Spacious Open Editorial Classroom Column */}
      <div className="min-w-0 flex-1 space-y-6">
        {/* Top Breadcrumb + Focus Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#5A5852]">
            <span>{lesson.subject}</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#716F69]" />
            <span className="font-semibold text-[#873D48]">{lesson.title}</span>
          </div>

          <button
            type="button"
            aria-pressed={distractionFree}
            onClick={onToggleDistractionFree}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
              distractionFree
                ? 'border-[#873D48] bg-[#873D48]/10 text-[#873D48]'
                : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852] hover:border-[#873D48] hover:text-[#20242C]'
            }`}
          >
            {distractionFree ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" /> Exit Focus
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" /> Focus Mode
              </>
            )}
          </button>
        </div>

        {/* Chapter Heading & Adaptive Reason */}
        <header className="space-y-2 border-b border-[#D8D0C3] pb-5">
          <h1 className="text-3xl font-semibold text-[#20242C] sm:text-4xl">
            {concept.title}
          </h1>
          <p className="max-w-prose text-sm leading-relaxed text-[#5A5852]">
            {concept.objective}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-[#716F69]">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" />
            <span>
              Leading with{' '}
              <strong className="text-[#873D48]">
                {FORMAT_LABELS[recommendedOrder[0]]}
              </strong>{' '}
              + {FORMAT_LABELS[recommendedOrder[1]]}
              {lastEvent ? ` — ${lastEvent.summary}` : ''}
            </span>
          </p>
          {language === 'es' && (
            <p className="text-xs text-[#716F69]">
              Nota: La navegación está en Español; el contenido de esta lección se muestra en Inglés.
            </p>
          )}
        </header>

        {/* Clean Horizontal Representation Tabs */}
        <div
          role="tablist"
          aria-label="Classroom representations"
          className="flex flex-wrap gap-1 border-b border-[#D8D0C3]"
        >
          {CLASSROOM_TABS.map((tab, idx) => {
            const isActive = activeArea === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`studio-tab-${tab.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`studio-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                type="button"
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                onClick={() => setActiveArea(tab.id)}
                className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-[#873D48] text-[#873D48]'
                    : 'border-transparent text-[#5A5852] hover:text-[#20242C]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Open Editorial Reading & Interactive Area (Not boxed in nested cards) */}
        <div
          id={`studio-panel-${activeArea}`}
          role="tabpanel"
          aria-labelledby={`studio-tab-${activeArea}`}
          tabIndex={0}
          className="pt-2"
        >
          {/* 1. LEARN (Textual Methodology) */}
          {activeArea === 'learn' &&
            (concept.id === 'concept-2-equivalent' ? (
              <TextualEquivalentLesson concept={concept} />
            ) : (
              <article className="max-w-prose space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#716F69]">
                  Prerequisites: {concept.prerequisites.join(' · ')}
                </p>
                <p className="text-base leading-relaxed text-[#20242C]">
                  {concept.intuitiveIntro}
                </p>

                <ConceptEquationStrip conceptId={concept.id} />

                <div className="flex items-start gap-3 border-l-2 border-[#C5A46D] bg-[#FFFEFA] py-3 pr-4 pl-4">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#20242C]">Key Idea</p>
                    <p className="mt-0.5 text-[#5A5852]">
                      {concept.revisionSummary}
                    </p>
                  </div>
                </div>
              </div>

              <section className="space-y-3 border-t border-[#D8D0C3] pt-6">
                <h2 className="text-xl font-semibold text-[#20242C]">
                  Definitions &amp; Terminology
                </h2>
                <dl className="space-y-3">
                  {concept.definitions.map((d) => (
                    <div key={d.term}>
                      <dt className="text-sm font-semibold text-[#20242C]">
                        {d.term}
                      </dt>
                      <dd className="text-sm text-[#5A5852]">{d.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="space-y-3 border-t border-[#D8D0C3] pt-6">
                <h2 className="text-xl font-semibold text-[#20242C]">
                  Step-by-Step Explanation
                </h2>
                <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#20242C]">
                  {concept.textContent.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="pt-2 text-sm text-[#5A5852]">
                  <strong className="text-[#20242C]">
                    Mathematical Reasoning:
                  </strong>{' '}
                  {concept.mathematicalReasoning}
                </p>
              </section>

              <section className="space-y-4 border-t border-[#D8D0C3] pt-6">
                <h2 className="text-xl font-semibold text-[#20242C]">
                  Worked Examples
                </h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {concept.textContent.workedExamples.map((ex) => (
                    <div
                      key={ex.title}
                      className="rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-4 text-xs"
                    >
                      <p className="font-semibold text-[#873D48]">{ex.title}</p>
                      <p className="mt-1 text-sm text-[#20242C]">
                        {ex.problem}
                      </p>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-[#5A5852]">
                        {ex.solutionSteps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="grid gap-6 border-t border-[#D8D0C3] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-base font-semibold text-[#20242C]">
                    Real-World Applications
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[#5A5852]">
                    {concept.realWorldApplications.map((app) => (
                      <li key={app}>{app}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#873D48]">
                    Common Misconception
                  </h3>
                  <p className="mt-2 text-sm text-[#20242C]">
                    {concept.misconception.commonMistake}
                  </p>
                  <p className="mt-1 text-sm text-[#5A5852]">
                    {concept.misconception.whyIncorrect}
                  </p>
                </div>
              </section>
            </article>
            ))}

          {/* 2. VISUAL (Visual Reasoning Methodology) */}
          {activeArea === 'visual' &&
            (concept.id === 'concept-1-parts' ? (
              <PartsVisualLesson />
            ) : concept.id === 'concept-2-equivalent' ? (
              <VisualEquivalentLesson />
            ) : concept.id === 'concept-3-comparing' ? (
              <ComparingVisualLesson />
            ) : (
              <ExploreWorkspace concept={concept} mode="visual" />
            ))}

          {/* 3. EXPLORE (Interactive Experimentation Methodology) */}
          {activeArea === 'explore' &&
            (concept.id === 'concept-1-parts' ? (
              <PartsInteractiveLesson />
            ) : concept.id === 'concept-2-equivalent' ? (
              <InteractiveEquivalentLesson />
            ) : concept.id === 'concept-3-comparing' ? (
              <ComparingInteractiveLesson />
            ) : (
              <ExploreWorkspace concept={concept} mode="interactive" />
            ))}

          {/* 4. LISTEN (With Synchronized Sentence Highlighting) */}
          {activeArea === 'listen' &&
            (concept.id === 'concept-1-parts' ? (
              <PartsAudioLesson />
            ) : concept.id === 'concept-2-equivalent' ? (
              <AudioEquivalentLesson />
            ) : concept.id === 'concept-3-comparing' ? (
              <ComparingAudioLesson />
            ) : (
              <div className="max-w-prose space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                {speechAvailable ? (
                  <>
                    <button
                      type="button"
                      onClick={handleToggleAudio}
                      className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-4 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
                    >
                      {isPlaying ? (
                        <>
                          <Square className="h-4 w-4" /> Stop Audio
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4" /> Listen (
                          {concept.audioContent.durationHint})
                        </>
                      )}
                    </button>
                    {isPlaying && (
                      <button
                        type="button"
                        onClick={handlePauseResume}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-3.5 py-2.5 text-sm font-semibold text-[#20242C] hover:border-[#873D48]"
                      >
                        {isPaused ? (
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
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#5A5852]">Speed:</span>
                      {[0.9, 1.0, 1.15].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          aria-pressed={speechRate === rate}
                          onClick={() => handleRateChange(rate)}
                          className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold ${
                            speechRate === rate
                              ? 'bg-[#873D48] text-[#FFFEFA]'
                              : 'border border-[#D8D0C3] bg-[#FFFEFA] text-[#5A5852]'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="rounded-md border border-[#C5A46D] bg-[#FFFEFA] px-3 py-2 text-xs text-[#20242C]">
                    Text-to-speech is not supported in this browser. Read the
                    transcript below.
                  </p>
                )}
              </div>

              <div className="border-t border-[#D8D0C3] pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                  Synchronized Transcript
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#20242C]">
                  {transcriptSentences.map((sentence, idx) => (
                    <span
                      key={sentence}
                      className={`mr-1.5 rounded px-1 py-0.5 transition-colors ${
                        activeSentenceIdx === idx
                          ? 'bg-[#873D48]/15 font-medium text-[#873D48]'
                          : ''
                      }`}
                    >
                      {sentence}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            ))}

          {/* 5. COMBINED (Visual/Interactive + Key Steps Side-by-Side) */}
          {activeArea === 'combined' &&
            (concept.id === 'concept-2-equivalent' ? (
              <div className="space-y-10">
                <VisualEquivalentLesson />
                <div className="border-t border-[#D8D0C3] pt-8">
                  <TextualEquivalentLesson concept={concept} />
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <ExploreWorkspace concept={concept} />
                <div className="max-w-prose space-y-3 border-t border-[#D8D0C3] pt-6">
                  <h2 className="text-xl font-semibold text-[#20242C]">
                    Core Steps &amp; Key Idea
                  </h2>
                  <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#20242C]">
                    {concept.textContent.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}

          {/* 5. STUDY NOTES */}
          {activeArea === 'notes' && (
            <StudyNotesPanel
              concept={concept}
              personalNote={personalNote}
              isBookmarked={isBookmarked}
              onChangeNote={(note) => onUpdatePersonalNote(concept.id, note)}
              onToggleBookmark={() => onToggleBookmark(concept.id)}
            />
          )}

          {/* 6. PRACTICE */}
          {activeArea === 'practice' && (
            <div className="max-w-prose space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-semibold text-[#20242C]">
                  {currentQuestion.type === 'mastery'
                    ? 'Mastery Check'
                    : `Practice (${currentQuestion.type === 'application' ? 'Application' : 'Reasoning'})`}
                </h2>
                <span className="text-xs font-semibold text-[#873D48]">
                  Question {questionIndex + 1} of {allQuestions.length}
                </span>
              </div>

              <p className="text-base text-[#20242C]">
                {currentQuestion.prompt}
              </p>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <label
                      key={opt}
                      className={`flex cursor-pointer items-center gap-3 rounded-md border p-3.5 text-sm transition-colors focus-within:ring-2 focus-within:ring-[#873D48] focus-within:ring-offset-1 ${
                        isSelected
                          ? 'border-[#873D48] bg-[#FFFEFA] font-medium text-[#20242C]'
                          : 'border-[#D8D0C3] bg-[#FFFEFA]/70 text-[#20242C] hover:bg-[#FFFEFA]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`check-${concept.id}-${questionIndex}`}
                        disabled={submittedResult !== null}
                        checked={isSelected}
                        onChange={() => setSelectedOption(idx)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-[#873D48] bg-[#873D48]'
                            : 'border-[#716F69] bg-[#FFFEFA]'
                        }`}
                      >
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FFFEFA]" />
                        )}
                      </span>
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>

              {!submittedResult && (
                <div className="space-y-4 pt-2">
                  <div>
                    <label
                      htmlFor="lesson-clarity"
                      className="block text-sm font-medium text-[#20242C]"
                    >
                      How clear was this explanation for you?{' '}
                      <strong className="text-[#873D48]">
                        {clarityRating} / 5
                      </strong>
                    </label>
                    <input
                      id="lesson-clarity"
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={clarityRating}
                      onChange={(e) => setClarityRating(Number(e.target.value))}
                      className="mt-2 w-full accent-[#873D48]"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleCheckSubmit}
                    className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer &amp; Adapt
                  </button>
                </div>
              )}

              {submittedResult && (
                <div aria-live="polite" className="space-y-3 pt-2">
                  <div
                    className={`flex items-start gap-3 rounded-md border p-4 ${
                      submittedResult.isCorrect
                        ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                        : 'border-amber-700/30 bg-amber-50 text-amber-950'
                    }`}
                  >
                    {submittedResult.isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                    )}
                    <div className="text-sm">
                      <p className="font-semibold">
                        {submittedResult.isCorrect
                          ? 'Correct!'
                          : 'Not quite — here is why:'}
                      </p>
                      <p className="mt-1">
                        {!submittedResult.isCorrect &&
                        selectedOption !== null &&
                        currentQuestion.optionFeedback?.[selectedOption]
                          ? currentQuestion.optionFeedback[selectedOption]
                          : currentQuestion.explanation}
                      </p>
                    </div>
                  </div>

                  {!submittedResult.isCorrect && (
                    <div className="border-l-2 border-[#873D48] bg-[#FFFEFA] py-3 pr-4 pl-4 text-sm">
                      <p className="font-semibold text-[#873D48]">
                        Alternative Explanation:{' '}
                        {concept.adaptiveReteach.title}
                      </p>
                      <p className="mt-1 text-[#20242C]">
                        {concept.adaptiveReteach.explanation}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const targetArea: ClassroomTab =
                            concept.adaptiveReteach.alternativeFormat ===
                              'visual' ||
                            concept.adaptiveReteach.alternativeFormat ===
                              'interactive'
                              ? 'explore'
                              : concept.adaptiveReteach.alternativeFormat ===
                                  'audio'
                                ? 'listen'
                                : 'learn';
                          setActiveArea(targetArea);
                          tabRefs.current[targetArea]?.focus();
                        }}
                        className="mt-3 rounded-md border border-[#873D48] bg-[#F6F2E9] px-3 py-1.5 text-xs font-semibold text-[#873D48] hover:bg-[#873D48] hover:text-[#FFFEFA]"
                      >
                        Try This Angle Now
                      </button>
                    </div>
                  )}

                  <div className="flex items-start gap-2.5 text-xs text-[#5A5852]">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
                    <span>
                      <strong className="text-[#20242C]">Adaptation:</strong>{' '}
                      {submittedResult.adaptationSummary}
                    </span>
                  </div>

                  {submittedResult.needsRemediation ? (
                    <button
                      type="button"
                      onClick={handleStartRemediation}
                      className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
                    >
                      Start Targeted Remediation
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : submittedResult.isMastery && !submittedResult.isCorrect ? (
                    <button
                      type="button"
                      onClick={handleRetryMastery}
                      className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
                    >
                      Retry Mastery Check
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
                    >
                      {questionIndex < allQuestions.length - 1
                        ? 'Next Question'
                        : conceptIndex < lesson.concepts.length - 1
                          ? 'Next Concept'
                          : 'Finish Lesson'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}

              {/* Targeted Remediation Panel (Pauses normal sequence) */}
              {remediationActive && (
                <div
                  aria-live="polite"
                  className="mt-6 space-y-5 rounded-lg border border-[#873D48] bg-[#FFFEFA] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8D0C3] pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
                        Targeted Remediation · Lesson Paused
                      </p>
                      <h3 className="mt-0.5 text-lg font-semibold text-[#20242C]">
                        {remediationActive.module.causeLabel}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const tab = formatToDefaultTab(
                          remediationActive.recommendedFormat
                        );
                        setActiveArea(tab);
                        tabRefs.current[tab]?.focus();
                      }}
                      className="rounded-md border border-[#873D48] bg-[#F6F2E9] px-3 py-1.5 text-xs font-semibold text-[#873D48] hover:bg-[#873D48] hover:text-[#FFFEFA]"
                    >
                      Open {FORMAT_LABELS[remediationActive.recommendedFormat]}
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-[#20242C]">
                    {remediationActive.module.explanation}
                  </p>

                  <div className="space-y-3 border-t border-[#D8D0C3] pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#716F69]">
                      Diagnostic Check
                    </p>
                    <p className="text-sm font-medium text-[#20242C]">
                      {remediationActive.module.diagnosticQuestion.prompt}
                    </p>

                    <div className="space-y-2">
                      {remediationActive.module.diagnosticQuestion.options.map(
                        (opt, idx) => (
                          <label
                            key={opt}
                            className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 text-sm ${
                              remediationChoice === idx
                                ? 'border-[#873D48] bg-[#F6F2E9] font-medium'
                                : 'border-[#D8D0C3] bg-[#FFFEFA]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="remediation-diag"
                              disabled={remediationSubmitted}
                              checked={remediationChoice === idx}
                              onChange={() => setRemediationChoice(idx)}
                              className="h-4 w-4 accent-[#873D48]"
                            />
                            <span>{opt}</span>
                          </label>
                        )
                      )}
                    </div>

                    {!remediationSubmitted ? (
                      <button
                        type="button"
                        disabled={remediationChoice === null}
                        onClick={() => setRemediationSubmitted(true)}
                        className="rounded-md bg-[#873D48] px-4 py-2 text-sm font-semibold text-[#FFFEFA] disabled:opacity-40"
                      >
                        Check Diagnostic Answer
                      </button>
                    ) : (
                      <div className="space-y-3">
                        <div
                          className={`rounded-md border p-3.5 text-sm ${
                            remediationChoice ===
                            remediationActive.module.diagnosticQuestion
                              .correctIndex
                              ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                              : 'border-amber-700/30 bg-amber-50 text-amber-950'
                          }`}
                        >
                          <p className="font-semibold">
                            {remediationChoice ===
                            remediationActive.module.diagnosticQuestion
                              .correctIndex
                              ? 'Clear! You resolved this step.'
                              : 'Let’s make it even simpler:'}
                          </p>
                          <p className="mt-1">
                            {remediationChoice ===
                            remediationActive.module.diagnosticQuestion
                              .correctIndex
                              ? remediationActive.module.diagnosticQuestion
                                  .explanation
                              : remediationActive.module.simplerExplanation}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleResumeFromRemediation}
                          className="inline-flex items-center gap-2 rounded-md bg-[#873D48] px-4 py-2 text-sm font-semibold text-[#FFFEFA] hover:bg-[#6F303A]"
                        >
                          Resume Lesson <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D8D0C3] pt-5">
          <button
            type="button"
            disabled={conceptIndex === 0}
            onClick={() => {
              setConceptIndex((c) => Math.max(0, c - 1));
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-3.5 py-2 text-xs font-semibold text-[#5A5852] hover:border-[#873D48] hover:text-[#20242C] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Previous Concept
          </button>

          {nextTab ? (
            <button
              type="button"
              onClick={() => setActiveArea(nextTab.id)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#873D48] px-4 py-2 text-xs font-semibold text-[#FFFEFA] hover:bg-[#6F303A]"
            >
              Next: {nextTab.label} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={conceptIndex === lesson.concepts.length - 1}
              onClick={() => {
                setConceptIndex((c) =>
                  Math.min(lesson.concepts.length - 1, c + 1)
                );
                setActiveArea(formatToDefaultTab(recommendedOrder[0]));
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#873D48] px-4 py-2 text-xs font-semibold text-[#FFFEFA] hover:bg-[#6F303A] disabled:opacity-40"
            >
              Next Concept <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Unboxed Editorial Right Rail */}
      {!distractionFree && (
        <aside className="w-full space-y-6 border-t border-[#D8D0C3] pt-6 lg:w-64 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          {/* Topic Outline */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              Topic Outline
            </h3>
            <nav aria-label="Topic outline" className="mt-2.5 space-y-1">
              {lesson.concepts.map((c, idx) => {
                const isCurrent = idx === conceptIndex;
                const isDone = completedIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setConceptIndex(idx);
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                    className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                      isCurrent
                        ? 'bg-[#873D48]/10 font-semibold text-[#873D48]'
                        : 'text-[#5A5852] hover:bg-[#E7E0D3]/50 hover:text-[#20242C]'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
                    ) : (
                      <span className="text-[11px] font-semibold text-[#716F69]">
                        {idx + 1}.
                      </span>
                    )}
                    <span className="truncate">{c.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Learning Progress */}
          <div className="border-t border-[#D8D0C3] pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              Unit Progress
            </h3>
            <div className="mt-2.5 flex items-center gap-3">
              <div
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E7E0D3]"
                role="progressbar"
                aria-valuenow={completionPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-[#873D48]"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-[#20242C]">
                {completionPct}%
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#5A5852]">
              {completedIds.length} of {lesson.concepts.length} concepts
              complete
            </p>
          </div>

          {/* Quick Actions */}
          <div className="space-y-1.5 border-t border-[#D8D0C3] pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#873D48]">
              Quick Actions
            </h3>
            <button
              type="button"
              onClick={() => setActiveArea('notes')}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium text-[#5A5852] hover:text-[#873D48]"
            >
              <PenLine className="h-3.5 w-3.5 text-[#873D48]" />
              <span>Add Note</span>
            </button>
            <button
              type="button"
              aria-pressed={isBookmarked}
              onClick={() => onToggleBookmark(concept.id)}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium text-[#5A5852] hover:text-[#873D48]"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#873D48]" />
              <span>
                {isBookmarked ? 'Bookmarked Topic' : 'Bookmark Topic'}
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenProgress}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium text-[#5A5852] hover:text-[#873D48]"
            >
              <FileText className="h-3.5 w-3.5 text-[#873D48]" />
              <span>View Summary</span>
            </button>
          </div>

          {/* Adaptive Coach */}
          <div className="border-t border-[#D8D0C3] pt-5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[#873D48]">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" />
              <span>Adaptive Coach</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-[#5A5852]">
              {studioRec.reason}
            </p>
            {activeArea !== studioRec.targetArea && (
              <button
                type="button"
                onClick={() => setActiveArea(studioRec.targetArea)}
                className="mt-2 inline-flex items-center gap-1 font-semibold text-[#873D48] hover:underline"
              >
                {studioRec.actionLabel} <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
        </aside>
      )}
    </div>
  );
};
