import type { Quiz, Question, QuestionType } from '../types/quiz';
import { MORSE_MAP } from './characters';

// Generate random options for multiple choice questions
function generateOptions(correctAnswer: string, allOptions: string[], count: number = 4): string[] {
  const options = [correctAnswer];
  const available = allOptions.filter(opt => opt !== correctAnswer);
  
  while (options.length < count && available.length > 0) {
    const randomIndex = Math.floor(Math.random() * available.length);
    options.push(available.splice(randomIndex, 1)[0]);
  }
  
  // Shuffle options
  return options.sort(() => Math.random() - 0.5);
}

// Generate a question
function generateQuestion(type: QuestionType, characters: string[]): Question {
  const character = characters[Math.floor(Math.random() * characters.length)];
  const morse = MORSE_MAP[character];
  
  let options: string[] = [];
  let correctAnswer: string = '';
  
  if (type === 'identify-character') {
    // Show morse, ask for character
    correctAnswer = character;
    options = generateOptions(character, characters);
  } else if (type === 'identify-morse') {
    // Show character, ask for morse
    correctAnswer = morse;
    const allMorse = characters.map(c => MORSE_MAP[c]);
    options = generateOptions(morse, allMorse);
  } else if (type === 'audio') {
    // Play audio, ask for character
    correctAnswer = character;
    options = generateOptions(character, characters);
  }
  
  return {
    id: Math.random(),
    type,
    morse,
    character,
    options,
    correctAnswer,
  };
}

// Generate a quiz for a lesson
export function generateQuiz(lessonId: number, characters: string[]): Quiz {
  const questionCount = 10;
  const questions: Question[] = [];
  const types: QuestionType[] = ['identify-character', 'identify-morse', 'audio'];
  
  for (let i = 0; i < questionCount; i++) {
    const type = types[i % types.length];
    questions.push(generateQuestion(type, characters));
  }
  
  return {
    id: Math.random(),
    lessonId,
    questions,
    score: 0,
    totalQuestions: questionCount,
    passed: false,
  };
}
