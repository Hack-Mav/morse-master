import { create } from 'zustand';
import type { Lesson } from '../types/lesson';
import { LESSONS } from '../data/lessons';

interface LessonState {
  currentLesson: number;
  lessons: Lesson[];
  setCurrentLesson: (lessonId: number) => void;
  completeLesson: (lessonId: number) => void;
  resetProgress: () => void;
  getLessonById: (id: number) => Lesson | undefined;
}

export const useLessonStore = create<LessonState>((set, get) => ({
  currentLesson: 1,
  lessons: LESSONS,
  
  setCurrentLesson: (lessonId) => {
    set({ currentLesson: lessonId });
  },
  
  completeLesson: (lessonId) => {
    set((state) => ({
      lessons: state.lessons.map((lesson) =>
        lesson.id === lessonId ? { ...lesson, completed: true } : lesson
      ),
    }));
  },
  
  resetProgress: () => {
    set({
      currentLesson: 1,
      lessons: LESSONS.map((lesson) => ({ ...lesson, completed: false })),
    });
  },
  
  getLessonById: (id) => {
    return get().lessons.find((lesson) => lesson.id === id);
  },
}));
