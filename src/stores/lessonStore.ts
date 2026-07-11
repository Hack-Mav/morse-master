import { create } from 'zustand';
import { persist } from 'zustand/middleware';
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

export const useLessonStore = create<LessonState>()(
  persist(
    (set, get) => ({
      currentLesson: 1,
      lessons: LESSONS,

      setCurrentLesson: (lessonId) => {
        set({ currentLesson: lessonId });
      },

      completeLesson: (lessonId) => {
        set((state) => {
          const lessons = state.lessons.map((lesson) =>
            lesson.id === lessonId ? { ...lesson, completed: true } : lesson
          );

          const nextLesson = lessons.find((lesson) => {
            if (lesson.completed) return false;
            if (lesson.id === 1) return true;
            const prev = lessons.find((l) => l.id === lesson.id - 1);
            return prev?.completed;
          });

          return {
            lessons,
            currentLesson: nextLesson ? nextLesson.id : state.currentLesson,
          };
        });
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
    }),
    {
      name: 'morsemaster_lessons',
    }
  )
);
