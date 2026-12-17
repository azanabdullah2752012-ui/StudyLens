export interface AudioTutorSegment {
  id: string;
  title: string;
  durationHint: string;
  script: string;
  pausePrompt?: string;
}

export interface AudioSpokenCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  correctResponse: string;
  incorrectResponse: string;
  alternateAnalogyTitle: string;
  alternateAnalogyScript: string;
}

export const EQUIVALENT_FRACTIONS_AUDIO_SEGMENTS: AudioTutorSegment[] = [
  {
    id: 'audio-eq-1-hook',
    title: '1. Folding a Sheet of Paper (Intuition)',
    durationHint: '~22 sec',
    script:
      'Take a moment to picture a plain sheet of notebook paper in front of you. Fold it cleanly into three equal columns, and shade just the first column. That shaded strip is one third of the page. Now, without erasing anything, fold the whole paper in half the other way. Open it back up. You now have six smaller rectangles, and two of them are shaded. Did the amount of ink on the page change? Not at all.',
    pausePrompt:
      'Pause and picture it: if you folded that same paper into three rows instead of two, how many smaller rectangles would be shaded out of nine?',
  },
  {
    id: 'audio-eq-2-rule',
    title: '2. Multiplying by One in Disguise',
    durationHint: '~24 sec',
    script:
      'Here is the mathematical reason that folding trick works. Whenever you multiply both the top and bottom of a fraction by the same number—say, two over two, or three over three—you are really multiplying by one. And multiplying any number by one never changes its value. That is why one third, two sixths, and three ninths all describe the exact same portion. And it works in reverse too: dividing six ninths by three over three simplifies it right back to two thirds.',
    pausePrompt:
      'Pause to test this mentally: what number divides cleanly into both four and eight to simplify four eighths?',
  },
  {
    id: 'audio-eq-3-trap',
    title: '3. The Addition Trap',
    durationHint: '~20 sec',
    script:
      'Now let’s talk about the most common mistake students make. Suppose you start with one third and add one to the top and one to the bottom, getting two fourths. Sounds tempting, right? But think about what two fourths actually is—it is half of the whole! One third is clearly smaller than half. Adding shifts the balance; only multiplying or dividing both parts together keeps the proportion fair.',
  },
  {
    id: 'audio-eq-4-recipe',
    title: '4. Real-World Check: Measuring in the Kitchen',
    durationHint: '~20 sec',
    script:
      'Imagine you are baking pancakes and the recipe calls for three fourths of a cup of milk. You reach into the drawer, and the only clean scoop left is a one-eighth cup measure. Instead of guessing, you can scale three fourths up to eighths. Ask yourself: how many eighths fit inside three fourths? Multiply both parts by two, and you get six eighths—so six level scoops gives you the exact same amount of milk.',
    pausePrompt:
      'Take a few seconds to double-check: why is six eighths equal to three fourths, and not five eighths?',
  },
];

export const EQUIVALENT_FRACTIONS_SPOKEN_CHECK: AudioSpokenCheck = {
  prompt:
    'Suppose a trail mix recipe needs 2/5 of a cup of almonds, and your measuring scoop holds 1/15 of a cup. How many scoops do you need?',
  options: [
    '5 scoops (added 10 to numerator? No, 5/15)',
    '6 scoops (scaled both parts by ×3 to get 6/15)',
    '12 scoops (added 10 to both parts to get 12/15)',
  ],
  correctIndex: 1,
  correctResponse:
    'Exactly right! To turn fifths into fifteenths, you multiply by three. Scaling the numerator two by three gives six—so six scoops of one fifteenth equals two fifths.',
  incorrectResponse:
    'Not quite—let’s step back and look at this through a completely different analogy.',
  alternateAnalogyTitle: 'Alternate Analogy: Trading Coins for Bills',
  alternateAnalogyScript:
    'Think of money instead of measuring cups. Imagine you have two one-dollar bills, and you trade each one-dollar bill for three coins. You did not get richer or poorer—you just traded each unit for three smaller units. So two bills become two times three, which is six smaller units out of five times three, fifteen. That is why two fifths equals six fifteenths.',
};
