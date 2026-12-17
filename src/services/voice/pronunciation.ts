const ORDINALS: Record<number, string> = {
  2: 'half',
  3: 'third',
  4: 'fourth',
  5: 'fifth',
  6: 'sixth',
  8: 'eighth',
  9: 'ninth',
  10: 'tenth',
  12: 'twelfth',
  15: 'fifteenth',
  16: 'sixteenth',
};

function pluralizeOrdinal(den: number, num: number): string {
  const base = ORDINALS[den];
  if (!base) return `${den}ths`;
  if (num === 1) return base;
  if (den === 2) return 'halves';
  return `${base}s`;
}

/**
 * Normalizes mathematical notation and punctuation for natural spoken cadence
 * without altering the displayed read-along transcript.
 */
export function normalizeForSpeech(text: string): string {
  return text
    .replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (_m, nStr, dStr) => {
      const n = Number(nStr);
      const d = Number(dStr);
      if (d === 0) return `${n} over zero`;
      return `${n} ${pluralizeOrdinal(d, n)}`;
    })
    .replace(/×\s*(\d+)/g, 'times $1')
    .replace(/÷\s*(\d+)/g, 'divided by $1')
    .replace(/—/g, ', ');
}

export function splitIntoSpeechSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}
