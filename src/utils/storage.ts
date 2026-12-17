import { DEFAULT_FORMAT_STATS, DEFAULT_WEIGHTS } from '../engine/adaptiveEngine';
import type { LearningProfile } from '../types/learning';

const STORAGE_KEY = 'studylens_profile_v2';

export function createInitialProfile(): LearningProfile {
  return {
    studentName: '',
    weights: { ...DEFAULT_WEIGHTS },
    formatStats: {
      text: { ...DEFAULT_FORMAT_STATS.text },
      visual: { ...DEFAULT_FORMAT_STATS.visual },
      audio: { ...DEFAULT_FORMAT_STATS.audio },
      interactive: { ...DEFAULT_FORMAT_STATS.interactive },
    },
    assessmentCompleted: false,
    assessmentCompletedAt: null,
    adaptationHistory: [],
    lessonProgress: {},
    accessibility: {
      fontSize: 'normal',
      lowBandwidth: false,
      language: 'en',
    },
    personalNotes: {},
    bookmarkedConcepts: [],
  };
}

function sanitizeStats(
  raw: Partial<Record<'text' | 'visual' | 'audio' | 'interactive', { attempts?: unknown; correct?: unknown; claritySum?: unknown }>> | undefined
) {
  const clean = (entry?: { attempts?: unknown; correct?: unknown; claritySum?: unknown }) => ({
    attempts: Math.max(0, Number(entry?.attempts) || 0),
    correct: Math.max(0, Number(entry?.correct) || 0),
    claritySum: Math.max(0, Number(entry?.claritySum) || 0),
  });
  return {
    text: clean(raw?.text),
    visual: clean(raw?.visual),
    audio: clean(raw?.audio),
    interactive: clean(raw?.interactive),
  };
}

export function loadProfile(): LearningProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProfile();
    const parsed = JSON.parse(raw) as Partial<LearningProfile>;
    if (!parsed || typeof parsed !== 'object' || !parsed.weights) {
      return createInitialProfile();
    }
    return {
      studentName:
        typeof parsed.studentName === 'string' ? parsed.studentName : '',
      weights: {
        text: Number(parsed.weights.text) || DEFAULT_WEIGHTS.text,
        visual: Number(parsed.weights.visual) || DEFAULT_WEIGHTS.visual,
        audio: Number(parsed.weights.audio) || DEFAULT_WEIGHTS.audio,
        interactive:
          Number(parsed.weights.interactive) || DEFAULT_WEIGHTS.interactive,
      },
      formatStats: sanitizeStats(parsed.formatStats),
      assessmentCompleted: Boolean(parsed.assessmentCompleted),
      assessmentCompletedAt: parsed.assessmentCompletedAt ?? null,
      adaptationHistory: Array.isArray(parsed.adaptationHistory)
        ? parsed.adaptationHistory
        : [],
      lessonProgress: parsed.lessonProgress ?? {},
      accessibility: {
        fontSize: parsed.accessibility?.fontSize ?? 'normal',
        lowBandwidth: Boolean(parsed.accessibility?.lowBandwidth),
        language: parsed.accessibility?.language ?? 'en',
      },
      personalNotes:
        parsed.personalNotes && typeof parsed.personalNotes === 'object'
          ? parsed.personalNotes
          : {},
      bookmarkedConcepts: Array.isArray(parsed.bookmarkedConcepts)
        ? parsed.bookmarkedConcepts
        : [],
      lastView: parsed.lastView,
      activeLessonId: parsed.activeLessonId,
    };
  } catch {
    return createInitialProfile();
  }
}

export function saveProfile(profile: LearningProfile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function resetProfile(): LearningProfile {
  const fresh = createInitialProfile();
  saveProfile(fresh);
  return fresh;
}
