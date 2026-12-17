# StudyLens

StudyLens is an adaptive learning web application built for **Ryze Hacks 2026**. It personalizes how concepts are presented across four learning modalities—**Text**, **Visual**, **Audio**, and **Interactive**—based on an initial learning-style assessment and ongoing comprehension and clarity signals.

## Features

- **Learning Profile & Initial Assessment**: Evaluates modality preferences (`text`, `visual`, `audio`, `interactive`) and maintains a persistent `LearningProfile` in browser `localStorage`.
- **Adaptive Format Engine**: Dynamically adjusts modality weights and recommends optimal format pairs from comprehension check performance, clarity ratings, and learning signals (`mastery`, `steady`, `low_confidence`, `careless_mistake`, `missing_prerequisite`, `conceptual_misunderstanding`, `representation_difficulty`, `insufficient_practice`).
- **Multi-Modal Lesson Studio**:
  - **Text**: Step-by-step explanations, definitions, rules/formulas, mathematical reasoning, and worked examples.
  - **Visual**: Interactive fraction and proportion diagrams (`fraction-bar`, `equivalent-split`, `compare-bars`, `ratio-grid`, `unit-rate`).
  - **Audio**: Segmented audio lessons powered by the browser Web Speech API (`BrowserSpeechProvider`).
  - **Interactive**: Hands-on exploration workspace (`ExploreWorkspace`) and personal study notes (`StudyNotesPanel`) with concept bookmarking.
- **Included Mathematics Curriculum**:
  - *Fractions & Proportions* (Parts of a Whole, Equivalent Fractions, Comparing Proportions)
  - *Ratios & Unit Rates* (Writing & Scaling Ratios, Unit Rates in Everyday Life)
- **Progress, Revision & Diagnostics**: Tracks completed and mastered concepts, adaptation history, and targeted remediation modules.
- **Accessibility & Localization**: Adjustable font sizes (`normal`, `large`, `xlarge`), low-bandwidth mode toggle, distraction-free mode, and English/Spanish (`en` / `es`) UI localization.

## Technology Stack

- **Framework**: React 19, TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: `lucide-react`
- **Linting**: `oxlint`
- **Speech**: Browser Web Speech API (`speechSynthesis`)
- **Persistence**: Client-side `localStorage` (no backend or external API keys required)

## Local Setup

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Build & Lint

```bash
# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview

# Run the linter
npm run lint
```
