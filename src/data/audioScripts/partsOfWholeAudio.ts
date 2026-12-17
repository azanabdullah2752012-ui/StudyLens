import type {
  AudioSpokenCheck,
  AudioTutorSegment,
} from './equivalentFractionsAudio';

export const PARTS_OF_WHOLE_AUDIO_SEGMENTS: AudioTutorSegment[] = [
  {
    id: 'audio-parts-1-fair',
    title: '1. Why Equal Parts Come First',
    durationHint: '~20 sec',
    script:
      'Before we write a single fraction, picture sharing one pan of brownies with three friends. If someone slices one giant corner and three tiny crumbs, nobody would call that fair—and in math, it is not a fraction either. A fraction only works when every piece of the whole is the exact same size.',
    pausePrompt:
      'Pause and check: if a circle is split into 4 pieces of different sizes, can one piece be called 1/4?',
  },
  {
    id: 'audio-parts-2-names',
    title: '2. What Top and Bottom Really Mean',
    durationHint: '~22 sec',
    script:
      'Once all pieces are equal, two numbers tell the whole story. The bottom number—the denominator—answers: how many equal pieces make one complete whole? The top number—the numerator—answers: how many of those pieces are we counting right now? So in two fifths, the whole has five equal pieces, and we have two of them.',
    pausePrompt:
      'Pause to picture it: if you have 5 out of 5 equal pieces, what whole number does 5/5 equal?',
  },
  {
    id: 'audio-parts-3-trap',
    title: '3. Avoiding the Leftover-Pieces Trap',
    durationHint: '~20 sec',
    script:
      'Here is a classic mistake: imagine a granola bar cut into five equal pieces, and you eat two, leaving three behind. Many students write two thirds—comparing eaten pieces to leftover pieces. That is wrong! The bottom number is always the total pieces in the entire bar, which is five, giving two fifths.',
  },
  {
    id: 'audio-parts-4-battery',
    title: '4. Real-World Check: Phone Battery Bars',
    durationHint: '~18 sec',
    script:
      'Think of a battery icon divided into eight equal bars. If five bars are lit up and three are empty, what fraction of the battery is charged? Five lit bars out of eight total bars equals five eighths—never five thirds.',
  },
];

export const PARTS_OF_WHOLE_SPOKEN_CHECK: AudioSpokenCheck = {
  prompt:
    'A sketchbook has 10 equal pages. You draw on 3 pages and leave 7 blank. What fraction of the sketchbook has drawings?',
  options: [
    '3/7 (drawn pages over blank pages)',
    '3/10 (drawn pages over total pages)',
    '7/10 (blank pages over total pages)',
  ],
  correctIndex: 1,
  correctResponse:
    'Exactly right! 3 drawn pages out of 10 total equal pages in the sketchbook is 3/10.',
  incorrectResponse:
    'Not quite—let’s look at this using a completely different everyday example.',
  alternateAnalogyTitle: 'Alternate Analogy: Egg Carton',
  alternateAnalogyScript:
    'Picture a carton that holds 10 eggs. If 3 slots have eggs and 7 slots are empty, you do not say the carton is three sevenths full—you count all 10 slots in the whole carton. So 3 out of 10 slots is 3/10.',
};
