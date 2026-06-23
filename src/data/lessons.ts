import type { Lesson } from '../types/lesson';
import { CHARACTERS } from './characters';

// Helper to get characters by symbol
const getChars = (symbols: string[]) => {
  return CHARACTERS.filter(c => symbols.includes(c.symbol));
};

export const LESSONS: Lesson[] = [
  // Phase 1: Foundation (Letters - Easiest to Hardest)
  {
    id: 1,
    title: 'Lesson 1: E & T',
    description: 'The simplest Morse characters - single dot and dash',
    category: 'letters',
    characters: getChars(['E', 'T']),
    completed: false,
  },
  {
    id: 2,
    title: 'Lesson 2: A, N, M, I',
    description: 'Two-element Morse patterns',
    category: 'letters',
    characters: getChars(['A', 'N', 'M', 'I']),
    completed: false,
  },
  {
    id: 3,
    title: 'Lesson 3: S, U, R, K',
    description: 'Three-element Morse patterns',
    category: 'letters',
    characters: getChars(['S', 'U', 'R', 'K']),
    completed: false,
  },
  {
    id: 4,
    title: 'Lesson 4: D, G, O, H',
    description: 'Three to four element patterns',
    category: 'letters',
    characters: getChars(['D', 'G', 'O', 'H']),
    completed: false,
  },
  {
    id: 5,
    title: 'Lesson 5: B, L, C, F',
    description: 'Four-element patterns',
    category: 'letters',
    characters: getChars(['B', 'L', 'C', 'F']),
    completed: false,
  },
  {
    id: 6,
    title: 'Lesson 6: P, Q, V, X, Y, Z',
    description: 'Complex four-element patterns',
    category: 'letters',
    characters: getChars(['P', 'Q', 'V', 'X', 'Y', 'Z']),
    completed: false,
  },
  // Phase 2: Digits
  {
    id: 7,
    title: 'Lesson 7: Digits 0-5',
    description: 'Shorter digit patterns',
    category: 'digits',
    characters: getChars(['0', '1', '2', '3', '4', '5']),
    completed: false,
  },
  {
    id: 8,
    title: 'Lesson 8: Digits 6-9',
    description: 'Complete the digit set',
    category: 'digits',
    characters: getChars(['6', '7', '8', '9']),
    completed: false,
  },
  // Phase 3: Punctuation
  {
    id: 9,
    title: 'Lesson 9: Common Punctuation',
    description: 'Period, comma, question mark, exclamation',
    category: 'punctuation',
    characters: getChars(['.', ',', '?', '!']),
    completed: false,
  },
  {
    id: 10,
    title: 'Lesson 10: Additional Punctuation',
    description: 'More punctuation with letter review',
    category: 'punctuation',
    characters: getChars([':', ';', '-', '_', 'A', 'E', 'T']),
    completed: false,
  },
  // Phase 4: Integration
  {
    id: 11,
    title: 'Lesson 11: Mixed Letters & Digits',
    description: 'Combine letters and digits',
    category: 'mixed',
    characters: getChars(['A', 'B', 'C', '1', '2', '3', 'E', 'T']),
    completed: false,
  },
  {
    id: 12,
    title: 'Lesson 12: Full Mixed',
    description: 'Letters, digits, and punctuation together',
    category: 'mixed',
    characters: getChars(['A', 'B', '1', '2', '.', ',', '?', 'E', 'T']),
    completed: false,
  },
];
