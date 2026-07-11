import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  theme: 'light' | 'dark';
  playbackSpeed: number;
  frequency: number;
  darkMode: boolean;
  setTheme: (theme: 'light' | 'dark') => void;
  setPlaybackSpeed: (speed: number) => void;
  setFrequency: (frequency: number) => void;
  toggleDarkMode: () => void;
  resetSettings: () => void;
}

const initialState: SettingsState = {
  theme: 'dark',
  playbackSpeed: 1,
  frequency: 600,
  darkMode: true,
  setTheme: () => {},
  setPlaybackSpeed: () => {},
  setFrequency: () => {},
  toggleDarkMode: () => {},
  resetSettings: () => {},
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...initialState,

      setTheme: (theme) => {
        set({ theme, darkMode: theme === 'dark' });
      },

      setPlaybackSpeed: (speed) => {
        set({ playbackSpeed: speed });
      },

      setFrequency: (frequency) => {
        set({ frequency });
      },

      toggleDarkMode: () => {
        set((state) => {
          const newDarkMode = !state.darkMode;
          return {
            darkMode: newDarkMode,
            theme: newDarkMode ? 'dark' : 'light',
          };
        });
      },

      resetSettings: () => {
        set({
          theme: 'dark',
          playbackSpeed: 1,
          frequency: 600,
          darkMode: true,
        });
      },
    }),
    {
      name: 'morsemaster_settings',
    }
  )
);
