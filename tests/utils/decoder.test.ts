import { describe, it, expect } from 'vitest';
import { decodeFromMorse, validateDecodable, isValidMorse } from '../../src/utils/decoder';

describe('decodeFromMorse', () => {
  it('decodes a letter', () => {
    expect(decodeFromMorse('... --- ...')).toBe('SOS');
  });

  it('decodes multiple words', () => {
    expect(decodeFromMorse('.... . .-.. .-.. --- / .-- --- .-. .-.. -..')).toBe('HELLO WORLD');
  });

  it('marks invalid morse as [?]', () => {
    expect(decodeFromMorse('.......')).toBe('[?]');
  });
});

describe('validateDecodable', () => {
  it('returns empty array for valid morse', () => {
    expect(validateDecodable('.- -...')).toEqual([]);
  });

  it('returns invalid patterns', () => {
    expect(validateDecodable('.- ???')).toEqual(['???']);
  });
});

describe('isValidMorse', () => {
  it('returns true for valid morse characters', () => {
    expect(isValidMorse('.- - /')).toBe(true);
  });

  it('returns false for invalid characters', () => {
    expect(isValidMorse('abc')).toBe(false);
  });
});
