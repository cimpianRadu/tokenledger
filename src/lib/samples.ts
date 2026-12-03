import { REFERENCE_TEXT } from './tokenizer';

/**
 * The texts every words-to-tokens ratio on the site is measured on, encoded at
 * build time. Pages that quote a ratio print the sample in full, so the reader
 * can see what was counted. Frozen for the same reason as REFERENCE_TEXT.
 */
export const SAMPLES = [
  { kind: 'English prose', text: REFERENCE_TEXT },
  {
    kind: 'Romanian prose',
    text: 'Un token este unitatea în care te facturează un model de limbaj. Nu este un cuvânt și nici un caracter.',
  },
  {
    kind: 'JavaScript',
    text: 'function costOf(tokens, ratePerMillion) {\n  return (tokens * ratePerMillion) / 1_000_000;\n}',
  },
  {
    kind: 'JSON',
    text: '{"role":"user","content":"Count the tokens in this request.","max_tokens":256}',
  },
];

/** One sentence heavy in Romanian diacritics. `stripDiacritics` gives its
 *  plain-letter twin, so the two counts differ only by the accents. */
export const DIACRITICS_TEXT =
  'Orașele își țin prețurile afișate în piață, iar cumpărătorii știu câți bani să pregătească înainte să plătească.';

export function stripDiacritics(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '');
}

/** Words the way a word processor counts them: runs between spaces. */
export function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

/** Three significant figures. A ratio from one short sample has no more. */
export function round3(n: number): number {
  if (!Number.isFinite(n) || n <= 0) return 0;
  const step = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 2);
  return Math.round(n / step) * step;
}
