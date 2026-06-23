import { MORSE_MAP } from '../data/characters';

/**
 * Convert text to Morse code
 * @param text - Input text to convert
 * @returns Morse code string with proper spacing
 */
export function encodeToMorse(text: string): string {
  return text
    .toUpperCase()
    .split('')
    .map(char => {
      if (char === ' ') {
        return '/'; // Word separator
      }
      if (char === '\n') {
        return '\n'; // Preserve newlines
      }
      const morse = MORSE_MAP[char];
      if (morse) {
        return morse;
      }
      // Return unsupported character as [?]
      return '[?]';
    })
    .join(' ');
}

/**
 * Validate if text can be encoded to Morse
 * @param text - Input text to validate
 * @returns Array of unsupported characters
 */
export function validateEncodable(text: string): string[] {
  const unsupported: string[] = [];
  text.toUpperCase().split('').forEach(char => {
    if (char !== ' ' && char !== '\n' && !MORSE_MAP[char]) {
      if (!unsupported.includes(char)) {
        unsupported.push(char);
      }
    }
  });
  return unsupported;
}
