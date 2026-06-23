/**
 * Validate user input for various contexts
 */

/**
 * Validate lesson completion accuracy
 * @param correct - Number of correct answers
 * @param total - Total number of questions
 * @param threshold - Required accuracy threshold (default 0.9 for 90%)
 * @returns True if accuracy meets threshold
 */
export function validateLessonCompletion(
  correct: number,
  total: number,
  threshold: number = 0.9
): boolean {
  if (total === 0) return false;
  const accuracy = correct / total;
  return accuracy >= threshold;
}

/**
 * Calculate accuracy percentage
 * @param correct - Number of correct answers
 * @param total - Total number of questions
 * @returns Accuracy as percentage (0-100)
 */
export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

/**
 * Calculate WPM (Words Per Minute) for Morse
 * @param characters - Number of characters transmitted
 * @param minutes - Time in minutes
 * @returns WPM calculation
 */
export function calculateWPM(characters: number, minutes: number): number {
  if (minutes === 0) return 0;
  // Standard: 5 characters = 1 word
  return Math.round((characters / 5) / minutes);
}

/**
 * Check if character is mastered
 * @param consecutiveCorrect - Number of consecutive correct answers
 * @param threshold - Required consecutive correct (default 10)
 * @returns True if character is mastered
 */
export function isCharacterMastered(
  consecutiveCorrect: number,
  threshold: number = 10
): boolean {
  return consecutiveCorrect >= threshold;
}

/**
 * Validate streak calculation
 * @param practiceMinutes - Minutes practiced today
 * @param threshold - Required minutes for streak (default 5)
 * @returns True if streak should be maintained
 */
export function validateStreakDay(
  practiceMinutes: number,
  threshold: number = 5
): boolean {
  return practiceMinutes >= threshold;
}

/**
 * Sanitize user input to prevent XSS
 * @param input - User input string
 * @returns Sanitized string
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Validate if a character is supported
 * @param char - Character to check
 * @returns True if character is in the Morse dictionary
 */
export function isSupportedCharacter(char: string): boolean {
  const supported = /^[A-Z0-9 .,?!'/:&:;=+\-_"$]$/;
  return supported.test(char.toUpperCase());
}
