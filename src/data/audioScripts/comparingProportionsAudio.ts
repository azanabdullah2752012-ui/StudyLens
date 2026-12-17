import type {
  AudioSpokenCheck,
  AudioTutorSegment,
} from './equivalentFractionsAudio';

export const COMPARING_PROPORTIONS_AUDIO_SEGMENTS: AudioTutorSegment[] = [
  {
    id: 'audio-cmp-1-paradox',
    title: '1. The Pizza Slice Paradox',
    durationHint: '~20 sec',
    script:
      'Imagine two identical pizzas. One is cut into 3 giant slices, and you take 1 slice. The other is cut into 8 narrow slices, and you take 1 slice. Notice that 8 is a bigger number than 3—yet 1/8 is much smaller than 1/3! Why? Because the more ways you split the same whole, the smaller each individual piece becomes.',
    pausePrompt:
      'Pause and picture it: between 1/4 of a cake and 1/6 of the same cake, which slice is larger?',
  },
  {
    id: 'audio-cmp-2-half',
    title: '2. Using One Half as a Measuring Stick',
    durationHint: '~22 sec',
    script:
      'Because denominators change piece sizes, comparing just the top numbers can fool you. Instead, try comparing both fractions to one half. Take three eighths versus two thirds. Half of eight is four, so three eighths is under half. Half of three is one and a half, so two thirds is over half. Without doing any hard math, you know two thirds is larger.',
    pausePrompt:
      'Pause to test this: is 4/9 less than 1/2, or greater than 1/2?',
  },
  {
    id: 'audio-cmp-3-common',
    title: '3. When Both Are on the Same Side of Half',
    durationHint: '~20 sec',
    script:
      'What if both fractions are over half—like three fourths and five sixths? Now the one-half shortcut is not enough. To compare them fairly, give them the exact same piece size—a common denominator. Convert both to twelfths: three fourths becomes nine twelfths, and five sixths becomes ten twelfths. Ten is larger than nine, so five sixths wins.',
  },
  {
    id: 'audio-cmp-4-reading',
    title: '4. Real-World Check: Reading Progress',
    durationHint: '~18 sec',
    script:
      'Suppose Maya read 3/8 of her novel and Leo read 2/3 of his, and both books are the same length. Even though 3 is bigger than 2, Leo is past the halfway mark while Maya is still behind it.',
  },
];

export const COMPARING_PROPORTIONS_SPOKEN_CHECK: AudioSpokenCheck = {
  prompt:
    'Two runners track their weekly goal. Runner A finished 4/9 of the route, and Runner B finished 5/8 of the route. Who finished MORE?',
  options: [
    'Runner A (4/9), because 9 is larger than 8',
    'Runner B (5/8), because 5/8 is over 1/2 while 4/9 is under 1/2',
    'They finished the exact same amount',
  ],
  correctIndex: 1,
  correctResponse:
    'Exactly right! Half of 8 is 4, so 5/8 is over 1/2. Half of 9 is 4.5, so 4/9 is under 1/2. Runner B is ahead.',
  incorrectResponse:
    'Not quite—let’s step back and use a different everyday comparison.',
  alternateAnalogyTitle: 'Alternate Analogy: Quiz Scores',
  alternateAnalogyScript:
    'Think of two short quizzes. On an 8-point quiz, getting 5 points is more than half (half of 8 is 4). On a 9-point quiz, getting 4 points is less than half (half of 9 is 4.5). Clearly, scoring over 50% beats scoring under 50%, so 5/8 is greater than 4/9.',
};
