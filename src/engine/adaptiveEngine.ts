import type {
  AdaptationEvent,
  AssessmentResponse,
  FormatStats,
  FormatWeights,
  LearningFormat,
  LearningSignal,
} from '../types/learning';

export const FORMAT_LABELS: Record<LearningFormat, string> = {
  text: 'Structured Text',
  visual: 'Visual Diagrams',
  audio: 'Audio Narration',
  interactive: 'Interactive Practice',
};

export const FORMAT_DESCRIPTIONS: Record<LearningFormat, string> = {
  text: 'Progressive explanations, worked examples, and key takeaways.',
  visual: 'Labelled diagrams, spatial bars, and visual comparisons.',
  audio: 'Natural spoken walkthroughs with speed, pause, and transcript.',
  interactive: 'Hands-on sliders to manipulate values and observe consequences.',
};

export const DEFAULT_WEIGHTS: FormatWeights = {
  text: 50,
  visual: 50,
  audio: 50,
  interactive: 50,
};

export const DEFAULT_FORMAT_STATS: Record<LearningFormat, FormatStats> = {
  text: { attempts: 0, correct: 0, claritySum: 0 },
  visual: { attempts: 0, correct: 0, claritySum: 0 },
  audio: { attempts: 0, correct: 0, claritySum: 0 },
  interactive: { attempts: 0, correct: 0, claritySum: 0 },
};

function clampWeight(value: number): number {
  return Math.max(15, Math.min(95, Math.round(value)));
}

/**
 * Computes initial format weights from the 5-step interactive assessment.
 * Treats the result as an initial estimate, never a permanent label.
 */
export function scoreAssessment(responses: AssessmentResponse[]): FormatWeights {
  const scores: FormatWeights = {
    text: 45,
    visual: 45,
    audio: 45,
    interactive: 45,
  };

  for (const res of responses) {
    const fmt = res.formatTested;
    const clarityDelta = (res.clarityRating - 3) * 3;
    scores[fmt] += clarityDelta;

    if (res.isCorrect === true) {
      scores[fmt] += 6;
    } else if (res.isCorrect === false) {
      scores[fmt] -= 3;
    }

    if (res.preferredFormat) {
      scores[res.preferredFormat] += 12;
    }
  }

  return {
    text: clampWeight(scores.text),
    visual: clampWeight(scores.visual),
    audio: clampWeight(scores.audio),
    interactive: clampWeight(scores.interactive),
  };
}

/**
 * Returns formats sorted from highest to lowest combined weight + accuracy signal.
 */
export function getRecommendedFormats(
  weights: FormatWeights,
  stats?: Record<LearningFormat, FormatStats>
): LearningFormat[] {
  const formats: LearningFormat[] = ['text', 'visual', 'audio', 'interactive'];
  return [...formats].sort((a, b) => {
    const accA =
      stats && stats[a].attempts > 0
        ? (stats[a].correct / stats[a].attempts) * 10
        : 0;
    const accB =
      stats && stats[b].attempts > 0
        ? (stats[b].correct / stats[b].attempts) * 10
        : 0;
    return weights[b] + accB - (weights[a] + accA);
  });
}

/**
 * Classifies the learning signal to distinguish mastery, steady progress,
 * low confidence, missing prerequisite, conceptual misunderstanding,
 * representation difficulty, and insufficient practice.
 */
export function classifyLearningSignal(input: {
  isCorrect: boolean;
  clarityRating: number;
  priorAttemptsOnFormat: number;
  priorCorrectOnFormat?: number;
  recentFailedCount?: number;
  questionType?: 'application' | 'reasoning' | 'mastery';
}): LearningSignal {
  if (input.isCorrect) {
    if (input.clarityRating >= 4) return 'mastery';
    if (input.clarityRating === 3) return 'steady';
    return 'low_confidence';
  }

  // Careless slip: high clarity + proven prior success (>= 2 correct) on this format
  if (input.clarityRating >= 4 && (input.priorCorrectOnFormat ?? 0) >= 2) {
    return 'careless_mistake';
  }

  // Repeated failures across formats or foundational checks point to missing prerequisites
  if ((input.recentFailedCount ?? 0) >= 2 && input.questionType === 'application') {
    return 'missing_prerequisite';
  }

  if (input.clarityRating <= 2) {
    return 'representation_difficulty';
  }

  if (input.clarityRating >= 4) {
    return 'conceptual_misunderstanding';
  }

  if (input.questionType === 'reasoning') {
    return 'conceptual_misunderstanding';
  }

  return input.priorAttemptsOnFormat === 0
    ? 'insufficient_practice'
    : 'missing_prerequisite';
}

/**
 * Adapts format weights based on comprehension accuracy, clarity feedback,
 * and accumulated format statistics. Prevents ping-ponging across repeated failures.
 */
export function adaptWeightsFromPerformance(
  currentWeights: FormatWeights,
  currentStats: Record<LearningFormat, FormatStats>,
  input: {
    conceptTitle: string;
    formatUsed: LearningFormat;
    isCorrect: boolean;
    clarityRating: number;
    questionType?: 'application' | 'reasoning' | 'mastery';
    recentFailedFormats?: LearningFormat[];
  }
): {
  nextWeights: FormatWeights;
  nextStats: Record<LearningFormat, FormatStats>;
  event: AdaptationEvent;
} {
  const nextWeights: FormatWeights = { ...currentWeights };
  const nextStats: Record<LearningFormat, FormatStats> = {
    text: { ...currentStats.text },
    visual: { ...currentStats.visual },
    audio: { ...currentStats.audio },
    interactive: { ...currentStats.interactive },
  };

  const {
    formatUsed,
    isCorrect,
    clarityRating,
    conceptTitle,
    questionType,
    recentFailedFormats = [],
  } = input;
  const priorAttempts = nextStats[formatUsed].attempts;
  const priorCorrect = nextStats[formatUsed].correct;

  nextStats[formatUsed].attempts += 1;
  if (isCorrect) nextStats[formatUsed].correct += 1;
  nextStats[formatUsed].claritySum += clarityRating;

  const signal = classifyLearningSignal({
    isCorrect,
    clarityRating,
    priorAttemptsOnFormat: priorAttempts,
    priorCorrectOnFormat: priorCorrect,
    recentFailedCount: recentFailedFormats.length,
    questionType,
  });

  const allAlternatives = getRecommendedFormats(nextWeights, nextStats).filter(
    (f) => f !== formatUsed
  );
  const untriedAlternatives = allAlternatives.filter(
    (f) => !recentFailedFormats.includes(f)
  );
  const nextBest = untriedAlternatives[0] ?? allAlternatives[0];
  const secondary =
    untriedAlternatives[1] ??
    allAlternatives.find((f) => f !== nextBest) ??
    allAlternatives[0];

  let summary = '';

  if (recentFailedFormats.length >= 3 && !isCorrect) {
    summary = `Repeated difficulty across multiple formats on "${conceptTitle}". Recommend stepping back to prerequisite concepts and combining ${FORMAT_LABELS[nextBest]} with worked examples.`;
  } else if (signal === 'mastery') {
    nextWeights[formatUsed] = clampWeight(nextWeights[formatUsed] + 7);
    summary = `Strong mastery with ${FORMAT_LABELS[formatUsed]} on "${conceptTitle}". Kept it leading, paired with ${FORMAT_LABELS[nextBest]}.`;
  } else if (signal === 'steady') {
    nextWeights[formatUsed] = clampWeight(nextWeights[formatUsed] + 3);
    summary = `Accurate answer with moderate clarity on "${conceptTitle}". Kept ${FORMAT_LABELS[formatUsed]} leading, reinforced by ${FORMAT_LABELS[nextBest]}.`;
  } else if (signal === 'low_confidence') {
    nextWeights[nextBest] = clampWeight(nextWeights[nextBest] + 4);
    summary = `Low confidence despite a correct answer on "${conceptTitle}". Pairing ${FORMAT_LABELS[formatUsed]} with ${FORMAT_LABELS[nextBest]} to build certainty.`;
  } else if (signal === 'representation_difficulty') {
    nextWeights[formatUsed] = clampWeight(nextWeights[formatUsed] - 10);
    nextWeights[nextBest] = clampWeight(nextWeights[nextBest] + 9);
    summary = `Difficulty interpreting ${FORMAT_LABELS[formatUsed]} on "${conceptTitle}". Switching to ${FORMAT_LABELS[nextBest]} + ${FORMAT_LABELS[secondary]}.`;
  } else if (signal === 'careless_mistake') {
    summary = `Likely a quick slip on "${conceptTitle}" (you reported high clarity and have succeeded with ${FORMAT_LABELS[formatUsed]} before). Keeping ${FORMAT_LABELS[formatUsed]} steady—double-check the wording and try again.`;
  } else if (signal === 'missing_prerequisite') {
    nextWeights[nextBest] = clampWeight(nextWeights[nextBest] + 6);
    summary = `Possible missing prerequisite on "${conceptTitle}". Pairing ${FORMAT_LABELS[nextBest]} with foundational examples before advancing.`;
  } else if (signal === 'conceptual_misunderstanding') {
    nextWeights[formatUsed] = clampWeight(nextWeights[formatUsed] - 6);
    nextWeights[nextBest] = clampWeight(nextWeights[nextBest] + 7);
    summary = `Conceptual misunderstanding detected on "${conceptTitle}". Switching to ${FORMAT_LABELS[nextBest]} to approach the idea from a different angle.`;
  } else {
    nextWeights[nextBest] = clampWeight(nextWeights[nextBest] + 4);
    summary = `Insufficient practice on "${conceptTitle}". Reinforcing with ${FORMAT_LABELS[nextBest]} before the mastery check.`;
  }

  // Gentle mean reversion toward 50
  const formats: LearningFormat[] = ['text', 'visual', 'audio', 'interactive'];
  for (const f of formats) {
    if (nextWeights[f] > 50) nextWeights[f] = clampWeight(nextWeights[f] - 1);
    else if (nextWeights[f] < 50) nextWeights[f] = clampWeight(nextWeights[f] + 1);
  }

  const orderedAfter = getRecommendedFormats(nextWeights, nextStats);
  const recommendedPair: [LearningFormat, LearningFormat] = [
    orderedAfter[0],
    orderedAfter[1],
  ];

  const event: AdaptationEvent = {
    id: `evt-${Date.now()}`,
    timestamp: new Date().toISOString(),
    conceptTitle,
    formatUsed,
    isCorrect,
    clarityRating,
    signal,
    recommendedPair,
    summary,
  };

  return { nextWeights, nextStats, event };
}

export type StudioArea = 'learn' | 'explore' | 'listen' | 'notes' | 'practice';

export interface StudioRecommendation {
  targetArea: StudioArea;
  actionLabel: string;
  reason: string;
}

/**
 * Provides a non-intrusive Learning Studio recommendation based on recent
 * performance, format weights, and concept progress.
 */
export function getStudioRecommendation(input: {
  weights: FormatWeights;
  formatStats: Record<LearningFormat, FormatStats>;
  lastSignal?: LearningSignal;
  isConceptMastered: boolean;
}): StudioRecommendation {
  const ordered = getRecommendedFormats(input.weights, input.formatStats);
  const top = ordered[0];

  if (input.isConceptMastered) {
    return {
      targetArea: 'notes',
      actionLabel: 'Review Study Notes',
      reason:
        'You have mastered this concept. Review the structured summary or add a personal note before moving on.',
    };
  }

  if (input.lastSignal === 'representation_difficulty') {
    return {
      targetArea: top === 'audio' ? 'listen' : 'explore',
      actionLabel:
        top === 'audio' ? 'Listen to Walkthrough' : 'Try Interactive Explore',
      reason:
        'Recent feedback showed difficulty interpreting the current representation. Switching to a hands-on or spoken explanation can build intuition.',
    };
  }

  if (
    input.lastSignal === 'conceptual_misunderstanding' ||
    input.lastSignal === 'missing_prerequisite'
  ) {
    return {
      targetArea: 'learn',
      actionLabel: 'Check Worked Examples',
      reason:
        'Your last check showed a conceptual gap or missing prerequisite. Reviewing the step-by-step worked examples can help.',
    };
  }

  if (top === 'interactive' || top === 'visual') {
    return {
      targetArea: 'explore',
      actionLabel: 'Open Interactive Explore',
      reason: `Your profile currently favors ${FORMAT_LABELS[top]}. Manipulating the live model first makes the formal rules click.`,
    };
  }

  if (top === 'audio') {
    return {
      targetArea: 'listen',
      actionLabel: 'Listen to Audio Explanation',
      reason:
        'Your profile currently favors Audio Narration. Start with the spoken walkthrough, then test yourself in Practice.',
    };
  }

  return {
    targetArea: 'practice',
    actionLabel: 'Test in Practice',
    reason:
      'Once the core steps and worked examples feel clear, verify your understanding with application and reasoning checks.',
  };
}
