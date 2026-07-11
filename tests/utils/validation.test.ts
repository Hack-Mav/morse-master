import { describe, it, expect } from 'vitest';
import {
  validateLessonCompletion,
  calculateAccuracy,
  calculateWPM,
  isCharacterMastered,
  validateStreakDay,
} from '../../src/utils/validation';

describe('validateLessonCompletion', () => {
  it('returns true when accuracy meets threshold', () => {
    expect(validateLessonCompletion(9, 10)).toBe(true);
  });

  it('returns false when accuracy is below threshold', () => {
    expect(validateLessonCompletion(8, 10)).toBe(false);
  });

  it('returns false when total is zero', () => {
    expect(validateLessonCompletion(0, 0)).toBe(false);
  });
});

describe('calculateAccuracy', () => {
  it('returns 100 for perfect score', () => {
    expect(calculateAccuracy(10, 10)).toBe(100);
  });

  it('returns 0 when total is zero', () => {
    expect(calculateAccuracy(0, 0)).toBe(0);
  });

  it('rounds to the nearest percentage', () => {
    expect(calculateAccuracy(1, 3)).toBe(33);
  });
});

describe('calculateWPM', () => {
  it('returns 0 when minutes is zero', () => {
    expect(calculateWPM(10, 0)).toBe(0);
  });

  it('calculates WPM based on 5 characters per word', () => {
    expect(calculateWPM(25, 1)).toBe(5);
  });
});

describe('isCharacterMastered', () => {
  it('returns true when consecutive correct meets threshold', () => {
    expect(isCharacterMastered(10)).toBe(true);
  });

  it('returns false when below threshold', () => {
    expect(isCharacterMastered(9)).toBe(false);
  });
});

describe('validateStreakDay', () => {
  it('returns true when practice minutes meet threshold', () => {
    expect(validateStreakDay(5)).toBe(true);
  });

  it('returns false when below threshold', () => {
    expect(validateStreakDay(4)).toBe(false);
  });
});
