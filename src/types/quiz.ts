export type QuestionType = 'identify-character' | 'identify-morse' | 'audio';

export interface Question {
  id: number;
  type: QuestionType;
  morse: string;
  character: string;
  options: string[];
  correctAnswer: string;
}

export interface Quiz {
  id: number;
  lessonId: number;
  questions: Question[];
  score: number;
  totalQuestions: number;
  passed: boolean;
}
