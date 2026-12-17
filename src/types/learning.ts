export type LearningFormat = 'text' | 'visual' | 'audio' | 'interactive';

export type FormatWeights = Record<LearningFormat, number>;

export type FontSizeSetting = 'normal' | 'large' | 'xlarge';
export type LanguageCode = 'en' | 'es';

export interface AccessibilitySettings {
  fontSize: FontSizeSetting;
  lowBandwidth: boolean;
  language: LanguageCode;
}

export interface FormatStats {
  attempts: number;
  correct: number;
  claritySum: number;
}

export type LearningSignal =
  | 'mastery'
  | 'steady'
  | 'low_confidence'
  | 'careless_mistake'
  | 'missing_prerequisite'
  | 'conceptual_misunderstanding'
  | 'representation_difficulty'
  | 'insufficient_practice';

export interface AdaptationEvent {
  id: string;
  timestamp: string;
  conceptTitle: string;
  formatUsed: LearningFormat;
  isCorrect: boolean;
  clarityRating: number; // 1 to 5
  signal: LearningSignal;
  recommendedPair: [LearningFormat, LearningFormat];
  summary: string;
}

export interface LessonProgressState {
  currentConceptIndex: number;
  completedConcepts: string[];
  masteredConcepts: string[];
  correctCount: number;
  attemptsCount: number;
  lastPracticedAt: string | null;
}

export interface LearningProfile {
  studentName: string;
  weights: FormatWeights;
  formatStats: Record<LearningFormat, FormatStats>;
  assessmentCompleted: boolean;
  assessmentCompletedAt: string | null;
  adaptationHistory: AdaptationEvent[];
  lessonProgress: Record<string, LessonProgressState>;
  accessibility: AccessibilitySettings;
  personalNotes: Record<string, string>; // keyed by conceptId
  bookmarkedConcepts: string[];
  lastView?:
    | 'home'
    | 'dashboard'
    | 'assessment'
    | 'profile'
    | 'subjects'
    | 'lesson'
    | 'progress';
  activeLessonId?: string;
}

export interface ComprehensionQuestion {
  type: 'application' | 'reasoning' | 'mastery';
  level?: 'understanding' | 'application' | 'reasoning' | 'misconception' | 'transfer';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  optionFeedback?: string[]; // Per-option diagnostic guidance
}

export interface WorkedExample {
  title: string;
  problem: string;
  solutionSteps: string[];
}

export interface RemediationModule {
  causeLabel: string;
  explanation: string;
  simplerExplanation: string;
  diagnosticQuestion: ComprehensionQuestion;
}

export interface ConceptStep {
  id: string;
  title: string;
  objective: string;
  prerequisites: string[];
  intuitiveIntro: string;
  definitions: { term: string; meaning: string }[];
  rulesAndFormulas: string[];
  mathematicalReasoning: string;
  realWorldApplications: string[];
  textContent: {
    steps: string[];
    workedExamples: WorkedExample[];
  };
  visualContent: {
    caption: string;
    diagramType:
      | 'fraction-bar'
      | 'equivalent-split'
      | 'compare-bars'
      | 'ratio-grid'
      | 'unit-rate';
  };
  audioContent: {
    script: string;
    durationHint: string;
  };
  interactiveContent: {
    prompt: string;
    type: 'fraction-builder' | 'equivalent-matcher' | 'proportion-slider' | 'ratio-explorer';
    targetNumerator: number;
    targetDenominator: number;
  };
  misconception: {
    commonMistake: string;
    whyIncorrect: string;
  };
  practiceQuestions: ComprehensionQuestion[]; // application + reasoning
  masteryQuestion: ComprehensionQuestion;
  adaptiveReteach: {
    title: string;
    alternativeFormat: LearningFormat;
    explanation: string;
  };
  remediation?: {
    prerequisite: RemediationModule;
    conceptual: RemediationModule;
  };
  revisionSummary: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  estimatedMinutes: number;
  description: string;
  prerequisites: string[];
  concepts: ConceptStep[];
  unitRevisionPoints: string[];
}

export interface AssessmentResponse {
  stepId: string;
  formatTested: LearningFormat;
  isCorrect: boolean | null;
  clarityRating: number;
  preferredFormat?: LearningFormat;
}
