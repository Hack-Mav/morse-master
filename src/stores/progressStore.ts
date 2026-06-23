import { create } from 'zustand';
import type { UserProgress } from '../types/progress';

interface ProgressState extends UserProgress {
  updateAccuracy: (accuracy: number) => void;
  updateStreak: (streak: number) => void;
  addMasteredCharacter: (character: string) => void;
  addPracticeTime: (minutes: number) => void;
  resetProgress: () => void;
}

const initialState: UserProgress = {
  currentLesson: 1,
  completedLessons: [],
  accuracy: 0,
  streak: 0,
  masteredCharacters: [],
  totalPracticeMinutes: 0,
};

export const useProgressStore = create<ProgressState>((set) => ({
  ...initialState,
  
  updateAccuracy: (accuracy) => {
    set({ accuracy });
  },
  
  updateStreak: (streak) => {
    set({ streak });
  },
  
  addMasteredCharacter: (character) => {
    set((state) => {
      if (state.masteredCharacters.includes(character)) {
        return state;
      }
      return {
        masteredCharacters: [...state.masteredCharacters, character],
      };
    });
  },
  
  addPracticeTime: (minutes) => {
    set((state) => ({
      totalPracticeMinutes: state.totalPracticeMinutes + minutes,
    }));
  },
  
  resetProgress: () => {
    set(initialState);
  },
}));
