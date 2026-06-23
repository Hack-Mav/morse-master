import { REVERSE_MORSE_MAP } from '../data/characters';

/**
 * Convert Morse code to text
 * @param morse - Morse code string to convert
 * @returns Decoded text
 */
export function decodeFromMorse(morse: string): string {
  return morse
    .trim()
    .split('/')
    .map(word => {
      return word
        .trim()
        .split(' ')
        .filter(code => code.length > 0)
        .map(code => {
          const char = REVERSE_MORSE_MAP[code];
          if (char) {
            return char;
          }
          // Return invalid morse as [?]
          return '[?]';
        })
        .join('');
    })
    .join(' ');
}

/**
 * Validate if Morse code can be decoded
 * @param morse - Morse code string to validate
 * @returns Array of invalid Morse patterns
 */
export function validateDecodable(morse: string): string[] {
  const invalid: string[] = [];
  const codes = morse
    .replace(/\//g, ' ')
    .split(' ')
    .filter(code => code.length > 0);
  
  codes.forEach(code => {
    if (!REVERSE_MORSE_MAP[code] && !invalid.includes(code)) {
      invalid.push(code);
    }
  });
  
  return invalid;
}

/**
 * Check if a string is valid Morse code
 * @param text - String to check
 * @returns True if string contains only valid Morse characters
 */
export function isValidMorse(text: string): boolean {
  const validChars = ['.', '-', ' ', '/'];
  return text.split('').every(char => validChars.includes(char));
}
