import { describe, it, expect } from 'vitest';
import { encodeToMorse, validateEncodable } from '../../src/utils/encoder';

describe('encodeToMorse', () => {
  it('encodes a single letter', () => {
    expect(encodeToMorse('SOS')).toBe('... --- ...');
  });

  it('uses a slash for word separators', () => {
    expect(encodeToMorse('HI')).toBe('.... ..');
  });

  it('preserves newlines', () => {
    expect(encodeToMorse('A\nB')).toContain('\n');
  });

  it('marks unsupported characters as [?]', () => {
    expect(encodeToMorse('A B')).toBe('.- / -...');
  });
});

describe('validateEncodable', () => {
  it('returns empty array for supported text', () => {
    expect(validateEncodable('HELLO')).toEqual([]);
  });

  it('returns unsupported characters', () => {
    expect(validateEncodable('A~')).toEqual(['~']);
  });

  it('does not duplicate unsupported characters', () => {
    expect(validateEncodable('A~~')).toEqual(['~']);
  });
});
