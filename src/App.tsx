import { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  User,
  ArrowRight,
  RotateCcw,
  Layers,
  BarChart3,
  Home,
  LayoutDashboard,
  Search,
  Sparkles,
} from 'lucide-react';
import { AccessibilityControls } from './components/AccessibilityControls';
import { AdaptiveLessonView } from './components/AdaptiveLessonView';
import { AssessmentFlow } from './components/AssessmentFlow';
import { LandingPage } from './components/LandingPage';
import { LearningProfileView } from './components/LearningProfileView';
import { ProgressRevisionView } from './components/ProgressRevisionView';
import { StudentDashboard } from './components/StudentDashboard';
import { SubjectSelectView } from './components/SubjectSelectView';
import { UI_STRINGS } from './data/i18n';
import { LESSONS } from './data/lessons';
import {
  adaptWeightsFromPerformance,
  getStudioRecommendation,
} from './engine/adaptiveEngine';
import type {
  AccessibilitySettings,
  FormatWeights,
  LearningFormat,
  LearningProfile,
  LearningSignal,
} from './types/learning';
import { loadProfile, resetProfile, saveProfile } from './utils/storage';

type ViewMode =
  | 'home'
  | 'dashboard'
  | 'assessment'
  | 'profile'
  | 'subjects'
  | 'lesson'
  | 'progress';

export function App() {
  const [profile, setProfile] = useState<LearningProfile>(() => loadProfile());
  const [view, setView] = useState<ViewMode>(() => {
    const loaded = loadProfile();
    if (loaded.lastView) return loaded.lastView;
    return loaded.assessmentCompleted ? 'profile' : 'home';
  });
  const [activeLessonId, setActiveLessonId] = useState<string>(
    () => loadProfile().activeLessonId ?? LESSONS[0].id
  );
  const [distractionFree, setDistractionFree] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [requestedConceptId, setRequestedConceptId] = useState<string | null>(
    null
  );

  const activeLesson =
    LESSONS.find((l) => l.id === activeLessonId) ?? LESSONS[0];
  const t = UI_STRINGS[profile.accessibility.language];

  useEffect(() => {
    saveProfile({
      ...profile,
      lastView: view,
      activeLessonId,
    });
  }, [profile, view, activeLessonId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  useEffect(() => {
    const sizeMap = {
      normal: '16px',
      large: '18px',
      xlarge: '20px',
    };
    document.documentElement.style.fontSize =
      sizeMap[profile.accessibility.fontSize];
  }, [profile.accessibility.fontSize]);

  const handleAssessmentComplete = (weights: FormatWeights) => {
    setProfile((prev) => ({
      ...prev,
      weights,
      assessmentCompleted: true,
      assessmentCompletedAt: new Date().toISOString(),
    }));
    setView('profile');
  };

  const handleUpdateWeight = (format: LearningFormat, value: number) => {
    setProfile((prev) => ({
      ...prev,
      weights: {
        ...prev.weights,
        [format]: value,
      },
    }));
  };

  const handleUpdateAccessibility = (next: AccessibilitySettings) => {
    setProfile((prev) => ({
      ...prev,
      accessibility: next,
    }));
  };

  const handleUpdatePersonalNote = (conceptId: string, note: string) => {
    setProfile((prev) => ({
      ...prev,
      personalNotes: {
        ...prev.personalNotes,
        [conceptId]: note,
      },
    }));
  };

  const handleToggleBookmark = (conceptId: string) => {
    setProfile((prev) => {
      const exists = prev.bookmarkedConcepts.includes(conceptId);
      return {
        ...prev,
        bookmarkedConcepts: exists
          ? prev.bookmarkedConcepts.filter((id) => id !== conceptId)
          : [...prev.bookmarkedConcepts, conceptId],
      };
    });
  };

  const handleRecordConceptResult = (input: {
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
  }): {
    summary: string;
    signal: LearningSignal;
    recommendedFormat: LearningFormat;
    isPersistentFailure: boolean;
  } => {
    const recentFailedFormats = profile.adaptationHistory
      .slice(0, 3)
      .filter((e) => !e.isCorrect)
      .map((e) => e.formatUsed);
    const isPersistentFailure =
      !input.isCorrect && recentFailedFormats.length >= 2;

    const { nextWeights, nextStats, event } = adaptWeightsFromPerformance(
      profile.weights,
      profile.formatStats,
      {
        conceptTitle: input.conceptTitle,
        formatUsed: input.formatUsed,
        isCorrect: input.isCorrect,
        clarityRating: input.clarityRating,
        questionType: input.questionType,
        recentFailedFormats,
      }
    );

    const targetLesson =
      LESSONS.find((l) => l.id === input.lessonId) ?? LESSONS[0];

    setProfile((prev) => {
      const existing = prev.lessonProgress[input.lessonId] ?? {
        currentConceptIndex: 0,
        completedConcepts: [],
        masteredConcepts: [],
        correctCount: 0,
        attemptsCount: 0,
        lastPracticedAt: null,
      };

      const completed =
        input.isMastery &&
        input.isCorrect &&
        !existing.completedConcepts.includes(input.conceptId)
          ? [...existing.completedConcepts, input.conceptId]
          : existing.completedConcepts;

      // Require Mastery Check + at least 66% of practice questions correct to earn mastery
      const requiredPracticeCorrect = Math.max(
        1,
        Math.ceil(input.practiceTotalCount * 0.66)
      );
      const mastered =
        input.isMastery &&
        input.isCorrect &&
        input.practiceCorrectCount >= requiredPracticeCorrect &&
        !existing.masteredConcepts.includes(input.conceptId)
          ? [...existing.masteredConcepts, input.conceptId]
          : existing.masteredConcepts;

      return {
        ...prev,
        weights: nextWeights,
        formatStats: nextStats,
        adaptationHistory: [event, ...prev.adaptationHistory].slice(0, 25),
        lessonProgress: {
          ...prev.lessonProgress,
          [input.lessonId]: {
            currentConceptIndex: Math.min(
              completed.length,
              targetLesson.concepts.length - 1
            ),
            completedConcepts: completed,
            masteredConcepts: mastered,
            correctCount: existing.correctCount + (input.isCorrect ? 1 : 0),
            attemptsCount: existing.attemptsCount + 1,
            lastPracticedAt: new Date().toISOString(),
          },
        },
      };
    });

    return {
      summary: event.summary,
      signal: event.signal,
      recommendedFormat: event.recommendedPair[0],
      isPersistentFailure,
    };
  };

  const handleResetAll = () => {
    const fresh = resetProfile();
    setProfile(fresh);
    setView('home');
  };

  const lowBw = profile.accessibility.lowBandwidth;

  const sidebarRec = getStudioRecommendation({
    weights: profile.weights,
    formatStats: profile.formatStats,
    lastSignal: profile.adaptationHistory[0]?.signal,
    isConceptMastered: false,
  });

  // Live search matches across units & concepts
  const trimmedSearch = searchQuery.trim().toLowerCase();
  const searchResults = trimmedSearch
    ? LESSONS.flatMap((lesson) =>
        lesson.concepts
          .filter(
            (c) =>
              c.title.toLowerCase().includes(trimmedSearch) ||
              c.objective.toLowerCase().includes(trimmedSearch) ||
              lesson.title.toLowerCase().includes(trimmedSearch)
          )
          .map((c) => ({ lesson, concept: c }))
      ).slice(0, 5)
    : [];

  const navItems: {
    id: ViewMode;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      id: 'subjects',
      label: t.navSubjects,
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: 'lesson',
      label: t.navLesson,
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      id: 'progress',
      label: t.navProgress,
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      id: 'assessment',
      label: t.navAssessment,
      icon: <Compass className="h-4 w-4" />,
    },
    {
      id: 'profile',
      label: t.navProfile,
      icon: <User className="h-4 w-4" />,
    },
  ];

  return (
    <div
      className={`min-h-screen bg-[#F6F2E9] text-[#20242C] lg:flex ${
        lowBw ? '[&_*]:transition-none' : ''
      }`}
    >
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-[#D8D0C3] lg:bg-[#FFFEFA] lg:p-5">
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => setView('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#873D48] text-[#FFFEFA]">
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <span className="block font-editorial text-xl font-semibold leading-none text-[#20242C]">
                StudyLens
              </span>
              <span className="mt-0.5 block text-[11px] font-medium text-[#716F69]">
                Learn · Explore · Master
              </span>
            </div>
          </button>

          <nav aria-label="Sidebar" className="space-y-1">
            {navItems.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#873D48] text-[#FFFEFA]'
                      : 'text-[#5A5852] hover:bg-[#F6F2E9] hover:text-[#20242C]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Adaptive Coach Card */}
        <div className="rounded-xl border border-[#D8D0C3] bg-[#F6F2E9] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#873D48]">
            <Sparkles className="h-4 w-4 text-[#C5A46D]" />
            <span>Adaptive Coach</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#5A5852]">
            {sidebarRec.reason}
          </p>
          <button
            type="button"
            onClick={() => setView('lesson')}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#873D48] px-3 py-2 text-xs font-semibold text-[#FFFEFA] transition-colors hover:bg-[#6F303A]"
          >
            {sidebarRec.actionLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar (Mobile Nav + Search + Accessibility) */}
        <header className="sticky top-0 z-20 border-b border-[#D8D0C3] bg-[#FFFEFA]">
          {/* Mobile-only Brand + Compact Icon Nav */}
          <div className="flex items-center justify-between gap-2 px-4 py-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => setView('home')}
              className="flex items-center gap-2 text-left text-[#20242C]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#873D48] text-[#FFFEFA]">
                <BookOpen className="h-4 w-4" />
              </span>
              <span className="font-editorial text-lg font-semibold">
                StudyLens
              </span>
            </button>

            <nav aria-label="Primary" className="flex items-center gap-1.5">
              {navItems
                .filter((i) => i.id !== 'home')
                .map((item) => {
                  const isActive = view === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={item.label}
                      onClick={() => setView(item.id)}
                      className={`inline-flex items-center justify-center rounded-md p-2 text-xs font-medium ${
                        isActive
                          ? 'bg-[#873D48]/10 text-[#873D48]'
                          : 'text-[#5A5852] hover:bg-[#E7E0D3]/60'
                      }`}
                    >
                      {item.icon}
                    </button>
                  );
                })}
            </nav>
          </div>

          {/* Search & Accessibility Row */}
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-[#D8D0C3]/60 bg-[#F6F2E9] px-4 py-2 sm:px-6 lg:border-t-0 lg:bg-[#FFFEFA] lg:py-3">
            {/* Topic/Concept Search */}
            <div className="relative w-full sm:max-w-xs md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#716F69]" />
              <input
                type="search"
                aria-label="Search for topics, concepts or questions"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics or concepts..."
                className="w-full rounded-md border border-[#D8D0C3] bg-[#FFFEFA] py-1.5 pr-3 pl-9 text-xs text-[#20242C] placeholder-[#716F69] focus:border-[#873D48]"
              />
              {searchResults.length > 0 && (
                <ul className="absolute right-0 left-0 z-30 mt-1 rounded-lg border border-[#D8D0C3] bg-[#FFFEFA] p-1.5 shadow-md">
                  {searchResults.map(({ lesson, concept }) => (
                    <li key={concept.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLessonId(lesson.id);
                          setRequestedConceptId(concept.id);
                          setSearchQuery('');
                          setView('lesson');
                        }}
                        className="w-full rounded-md px-3 py-2 text-left text-xs hover:bg-[#F6F2E9]"
                      >
                        <span className="block font-semibold text-[#20242C]">
                          {concept.title}
                        </span>
                        <span className="text-[11px] text-[#716F69]">
                          {lesson.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <AccessibilityControls
              settings={profile.accessibility}
              onChange={handleUpdateAccessibility}
            />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {view === 'home' && (
            <LandingPage
              studentName={profile.studentName}
              lessons={LESSONS}
              onSetStudentName={(name) =>
                setProfile((prev) => ({ ...prev, studentName: name }))
              }
              onStartAssessment={() => setView('assessment')}
              onOpenDashboard={() => setView('dashboard')}
              onSelectLesson={(id) => {
                setActiveLessonId(id);
                setView('lesson');
              }}
            />
          )}

          {view === 'dashboard' && (
            <StudentDashboard
              profile={profile}
              lessons={LESSONS}
              activeLessonId={activeLessonId}
              onResumeLesson={(lessonId, conceptId) => {
                setActiveLessonId(lessonId);
                if (conceptId) setRequestedConceptId(conceptId);
                setView('lesson');
              }}
              onOpenSubjects={() => setView('subjects')}
              onOpenAssessment={() => setView('assessment')}
              onOpenProfile={() => setView('profile')}
            />
          )}

          {view === 'assessment' && (
            <AssessmentFlow
              onComplete={handleAssessmentComplete}
              onCancel={() => setView('home')}
            />
          )}

          {view === 'subjects' && (
            <SubjectSelectView
              lessons={LESSONS}
              profile={profile}
              language={profile.accessibility.language}
              onSelectLesson={(id) => {
                setActiveLessonId(id);
                setView('lesson');
              }}
            />
          )}

          {view === 'profile' && (
            <div className="space-y-4">
              <LearningProfileView
                profile={profile}
                onUpdateWeight={handleUpdateWeight}
                onRetakeAssessment={() => setView('assessment')}
                onStartLesson={() => setView('lesson')}
                onBrowseSubjects={() => setView('subjects')}
              />
              <div className="mx-auto flex max-w-3xl justify-end">
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5852] hover:text-[#873D48]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset local profile data
                </button>
              </div>
            </div>
          )}

          {view === 'lesson' && (
            <AdaptiveLessonView
              lesson={activeLesson}
              profile={profile}
              language={profile.accessibility.language}
              distractionFree={distractionFree}
              requestedConceptId={requestedConceptId}
              onClearRequestedConcept={() => setRequestedConceptId(null)}
              onToggleDistractionFree={() => setDistractionFree((d) => !d)}
              onUpdatePersonalNote={handleUpdatePersonalNote}
              onToggleBookmark={handleToggleBookmark}
              onRecordConceptResult={handleRecordConceptResult}
              onOpenProfile={() => setView('profile')}
              onOpenProgress={() => setView('progress')}
            />
          )}

          {view === 'progress' && (
            <ProgressRevisionView
              lessons={LESSONS}
              profile={profile}
              language={profile.accessibility.language}
              onOpenLesson={(id) => {
                setActiveLessonId(id);
                setView('lesson');
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
