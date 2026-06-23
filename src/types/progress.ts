export interface UserProgress {
  currentLesson: number;
  completedLessons: number[];
  accuracy: number;
  streak: number;
  masteredCharacters: string[];
  totalPracticeMinutes: number;
}
