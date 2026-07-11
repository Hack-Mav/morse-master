import { describe, it, expect } from 'vitest';
import {
  AUDIO_TIMING,
  morseToAudioTiming,
  calculateMorseDuration,
  isValidFrequency,
  isValidSpeed,
} from '../../src/utils/audio';

describe('AUDIO_TIMING', () => {
  it('contains default timing constants', () => {
    expect(AUDIO_TIMING.DOT).toBe(100);
    expect(AUDIO_TIMING.DASH).toBe(300);
    expect(AUDIO_TIMING.DEFAULT_FREQUENCY).toBe(600);
  });
});

describe('morseToAudioTiming', () => {
  it('converts a dot to tone (trailing silence is removed)', () => {
    expect(morseToAudioTiming('.', 1)).toEqual([100, 1]);
  });

  it('converts a dash to tone (trailing silence is removed)', () => {
    expect(morseToAudioTiming('-', 1)).toEqual([300, 1]);
  });

  it('scales durations by speed and removes trailing silence', () => {
    expect(morseToAudioTiming('.', 2)).toEqual([50, 1]);
  });

  it('uses a word gap for slashes', () => {
    const timing = morseToAudioTiming('.- / -...', 1);
    expect(timing).toContain(700);
  });
});

describe('calculateMorseDuration', () => {
  it('returns total duration of morse audio', () => {
    expect(calculateMorseDuration('.', 1)).toBe(100);
  });

  it('scales duration by speed', () => {
    expect(calculateMorseDuration('.', 2)).toBe(50);
  });
});

describe('isValidFrequency', () => {
  it('returns true for valid frequency', () => {
    expect(isValidFrequency(600)).toBe(true);
  });

  it('returns false for out-of-range frequency', () => {
    expect(isValidFrequency(100)).toBe(false);
  });
});

describe('isValidSpeed', () => {
  it('returns true for valid speed', () => {
    expect(isValidSpeed(1)).toBe(true);
  });

  it('returns false for out-of-range speed', () => {
    expect(isValidSpeed(3)).toBe(false);
  });
});
