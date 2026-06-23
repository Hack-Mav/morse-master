export interface Character {
  symbol: string;        // Character (letter, digit, or punctuation)
  morse: string;         // Morse code pattern (ITU-R M.1677 standard)
  audioPattern: number[]; // Audio timing pattern for playback
  category: string;      // Category: 'letter' | 'digit' | 'punctuation' | 'special'
}
