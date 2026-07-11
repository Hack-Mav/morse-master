import type { Character } from '../types/character';

export const MORSE_MAP: Record<string, string> = {
  // Letters A-Z (ITU-R M.1677 Standard)
  A: ".-",              // di-dah
  B: "-...",            // dah-di-di-dit
  C: "-.-.",            // dah-di-dah-dit
  D: "-..",             // dah-di-dit
  E: ".",               // dit
  F: "..-.",            // di-di-dah-dit
  G: "--.",             // dah-dah-dit
  H: "....",            // di-di-di-dit
  I: "..",              // di-dit
  J: ".---",            // di-dah-dah-dah
  K: "-.-",             // dah-di-dah
  L: ".-..",            // di-dah-di-dit
  M: "--",              // dah-dah
  N: "-.",              // dah-dit
  O: "---",             // dah-dah-dah
  P: ".--.",            // di-dah-dah-dit
  Q: "--.-",            // dah-dah-di-dah
  R: ".-.",             // di-dah-dit
  S: "...",             // di-di-dit
  T: "-",               // dah
  U: "..-",             // di-di-dah
  V: "...-",            // di-di-di-dah
  W: ".--",             // di-dah-dah
  X: "-..-",            // dah-di-di-dah
  Y: "-.--",            // dah-di-dah-dah
  Z: "--..",            // dah-dah-di-dit
  // Digits 0-9 (ITU-R M.1677 Standard)
  '0': "-----",           // dah-dah-dah-dah-dah
  '1': ".----",           // di-dah-dah-dah-dah
  '2': "..---",           // di-di-dah-dah-dah
  '3': "...--",           // di-di-di-dah-dah
  '4': "....-",           // di-di-di-di-dah
  '5': ".....",           // di-di-di-di-dit
  '6': "-....",           // dah-di-di-di-dit
  '7': "--...",           // dah-dah-di-di-dit
  '8': "---..",           // dah-dah-dah-di-dit
  '9': "----.",           // dah-dah-dah-dah-dit
  // Punctuation (ITU-R M.1677 Standard)
  ".": ".-.-.-",        // Period - di-dah-di-dah-di-dah
  ",": "--..--",        // Comma - dah-dah-di-di-dah-dah
  "?": "..--..",        // Question Mark - di-di-dah-dah-di-dit
  "'": ".----.",        // Apostrophe - di-dah-dah-dah-dah-dit
  "!": "-.-.--",        // Exclamation Mark - dah-di-dah-dah-di-dah
  "/": "-..-.",         // Slash - dah-di-di-dah-dit
  "(": "-.--.",         // Open Parenthesis - dah-di-dah-dah-dit
  ")": "-.--.-",        // Close Parenthesis - dah-di-dah-dah-di-dah
  "&": ".-...",         // Ampersand - di-dah-di-di-dit
  ":": "---...",        // Colon - dah-dah-dah-di-di-dit
  ";": "-.-.-.",        // Semicolon - dah-di-dah-di-dah-dit
  "=": "-...-",         // Equals - dah-di-di-di-dah
  "+": ".-.-.",         // Plus - di-dah-di-dah-dit
  "-": "-....-",        // Hyphen - dah-di-di-di-di-dah
  "_": "..--.-",        // Underscore - di-di-dah-dah-di-dah
  "\"": ".-..-.",       // Quotation Mark - di-dah-di-di-dah-dit
  "$": "...-..-",       // Dollar Sign - di-di-di-dah-di-di-dah
  "@": ".--.-.",        // At Sign - di-dah-dah-di-dah-dit
  // Special characters
  " ": "/",             // Space (word separator)
  "\n": "\n"            // Newline (preserved)
};

export const CHARACTERS: Character[] = Object.entries(MORSE_MAP).map(([symbol, morse]) => {
  let category: string;
  if (symbol === ' ' || symbol === '\n') {
    category = 'special';
  } else if (/^[A-Z]$/.test(symbol)) {
    category = 'letter';
  } else if (/^[0-9]$/.test(symbol)) {
    category = 'digit';
  } else {
    category = 'punctuation';
  }

  return {
    symbol,
    morse,
    category,
  };
});

// Reverse lookup for decoding
export const REVERSE_MORSE_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([char, morse]) => [morse, char])
);
