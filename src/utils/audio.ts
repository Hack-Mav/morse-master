/**
 * Audio timing configuration
 */
export const AUDIO_TIMING = {
  DOT: 100,      // ms
  DASH: 300,     // ms
  SYMBOL_GAP: 100,  // ms
  LETTER_GAP: 300,  // ms
  WORD_GAP: 700,    // ms
  DEFAULT_FREQUENCY: 600, // Hz
  MIN_FREQUENCY: 400, // Hz
  MAX_FREQUENCY: 1000, // Hz
};

/**
 * Convert morse pattern to audio timing array
 * @param morse - Morse code string
 * @param speed - Playback speed multiplier (0.5, 0.75, 1, 1.25, 1.5)
 * @returns Array of [duration, type] where type is 0 for silence, 1 for tone
 */
export function morseToAudioTiming(morse: string, speed: number = 1): number[] {
  const pattern: number[] = [];
  const scale = 1 / speed;
  
  const dotDuration = AUDIO_TIMING.DOT * scale;
  const dashDuration = AUDIO_TIMING.DASH * scale;
  const symbolGap = AUDIO_TIMING.SYMBOL_GAP * scale;
  const letterGap = AUDIO_TIMING.LETTER_GAP * scale;
  const wordGap = AUDIO_TIMING.WORD_GAP * scale;

  for (let i = 0; i < morse.length; i++) {
    const char = morse[i];
    if (char === '.') {
      pattern.push(dotDuration, 1); // tone
      pattern.push(symbolGap, 0); // silence
    } else if (char === '-') {
      pattern.push(dashDuration, 1); // tone
      pattern.push(symbolGap, 0); // silence
    } else if (char === ' ') {
      pattern.push(letterGap, 0); // silence
    } else if (char === '/') {
      pattern.push(wordGap, 0); // silence
    }
  }

  // Remove trailing silence
  if (pattern.length >= 2 && pattern[pattern.length - 1] === 0) {
    pattern.pop();
    pattern.pop();
  }

  return pattern;
}

/**
 * Calculate total duration of morse audio
 * @param morse - Morse code string
 * @param speed - Playback speed multiplier
 * @returns Total duration in milliseconds
 */
export function calculateMorseDuration(morse: string, speed: number = 1): number {
  const timing = morseToAudioTiming(morse, speed);
  return timing.reduce((total, duration, index) => {
    if (index % 2 === 0) {
      return total + duration;
    }
    return total;
  }, 0);
}

/**
 * Validate frequency value
 * @param frequency - Frequency in Hz
 * @returns True if frequency is within valid range
 */
export function isValidFrequency(frequency: number): boolean {
  return frequency >= AUDIO_TIMING.MIN_FREQUENCY && frequency <= AUDIO_TIMING.MAX_FREQUENCY;
}

/**
 * Validate speed value
 * @param speed - Speed multiplier
 * @returns True if speed is within valid range
 */
export function isValidSpeed(speed: number): boolean {
  return speed >= 0.25 && speed <= 2;
}
