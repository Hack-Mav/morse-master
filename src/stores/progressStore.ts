import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress } from '../types/progress';

interface ProgressState extends UserProgress {
  updateAccuracy: (accuracy: number) => void;
  updateStreak: (increment?: number) => void;
  addMasteredCharacter: (character: string) => void;
  addPracticeTime: (minutes: number) => void;
  resetProgress: () => void;
}

const initialState: UserProgress = {
  completedLessons: [],
  accuracy: 0,
  streak: 0,
  masteredCharacters: [],
  totalPracticeMinutes: 0,
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      ...initialState,

      updateAccuracy: (accuracy) => {
        set((state) => ({
          accuracy: Math.round((state.accuracy + accuracy) / 2),
        }));
      },

      updateStreak: (increment = 1) => {
        set((state) => ({
          streak: state.streak + increment,
        }));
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
    }),
    {
      name: 'morsemaster_progress',
    }
  )
);
