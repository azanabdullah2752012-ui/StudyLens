import type { LanguageCode } from '../types/learning';

export const UI_STRINGS: Record<
  LanguageCode,
  {
    navAssessment: string;
    navSubjects: string;
    navLesson: string;
    navProfile: string;
    navProgress: string;
    heroEyebrow: string;
    heroTitle: string;
    heroBody: string;
    startAssessment: string;
    browseSubjects: string;
    card1Title: string;
    card1Body: string;
    card2Title: string;
    card2Body: string;
    card3Title: string;
    card3Body: string;
    a11yFontSize: string;
    a11yLowBandwidth: string;
    a11yLanguage: string;
    subjectsTitle: string;
    subjectsSubtitle: string;
    openUnit: string;
    continueUnit: string;
    completedBadge: string;
    progressTitle: string;
    revisionTitle: string;
  }
> = {
  en: {
    navAssessment: 'Assessment',
    navSubjects: 'Subjects',
    navLesson: 'Lesson',
    navProfile: 'Profile',
    navProgress: 'Progress',
    heroEyebrow: 'Accessible, Adaptive Education',
    heroTitle: 'Lessons that adapt to how you understand best.',
    heroBody:
      'StudyLens samples how you respond to text, visual diagrams, audio narration, and interactive practice. We treat your profile as a flexible starting point—never a permanent label—and adapt each concept as you go.',
    startAssessment: 'Start 5-Minute Assessment',
    browseSubjects: 'Browse Subjects',
    card1Title: 'No Permanent Labels',
    card1Body:
      'Your assessment is an initial estimate, not a diagnosis. Adjust your format mix anytime.',
    card2Title: 'Same Academic Rigor',
    card2Body:
      'Learning objectives stay consistent while explanations shift between text, visuals, audio, and practice.',
    card3Title: 'Saved Locally',
    card3Body:
      'No account required. Your profile, preferences, and progress stay in your browser across refreshes.',
    a11yFontSize: 'Text Size',
    a11yLowBandwidth: 'Low-Bandwidth',
    a11yLanguage: 'Language',
    subjectsTitle: 'Choose a Learning Unit',
    subjectsSubtitle:
      'Every unit keeps consistent academic standards while adapting explanations to your current learning profile.',
    openUnit: 'Start Unit',
    continueUnit: 'Continue Unit',
    completedBadge: 'Completed',
    progressTitle: 'Your Progress & Mastery',
    revisionTitle: 'Revision Summary',
  },
  es: {
    navAssessment: 'Evaluación',
    navSubjects: 'Materias',
    navLesson: 'Lección',
    navProfile: 'Perfil',
    navProgress: 'Progreso',
    heroEyebrow: 'Educación Accesible y Adaptativa',
    heroTitle: 'Lecciones que se adaptan a cómo comprendes mejor.',
    heroBody:
      'StudyLens observa cómo respondes al texto, diagramas visuales, narración de audio y práctica interactiva. Tratamos tu perfil como un punto de partida flexible, nunca como una etiqueta permanente.',
    startAssessment: 'Iniciar Evaluación (5 min)',
    browseSubjects: 'Explorar Materias',
    card1Title: 'Sin Etiquetas Permanentes',
    card1Body:
      'Tu evaluación es una estimación inicial, no un diagnóstico. Ajusta tus formatos cuando quieras.',
    card2Title: 'Mismo Rigor Académico',
    card2Body:
      'Los objetivos se mantienen iguales mientras las explicaciones cambian entre texto, visual, audio y práctica.',
    card3Title: 'Guardado Localmente',
    card3Body:
      'Sin cuenta requerida. Tu perfil, preferencias y progreso permanecen en tu navegador.',
    a11yFontSize: 'Tamaño de Texto',
    a11yLowBandwidth: 'Bajo Consumo',
    a11yLanguage: 'Idioma',
    subjectsTitle: 'Elige una Unidad de Aprendizaje',
    subjectsSubtitle:
      'Cada unidad mantiene estándares académicos claros mientras adapta las explicaciones a tu perfil.',
    openUnit: 'Iniciar Unidad',
    continueUnit: 'Continuar Unidad',
    completedBadge: 'Completado',
    progressTitle: 'Tu Progreso y Dominio',
    revisionTitle: 'Resumen de Repaso',
  },
};
