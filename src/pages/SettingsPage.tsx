import { useSettingsStore } from '../stores/settingsStore';
import { Volume2, Palette, RotateCcw } from 'lucide-react';

export function SettingsPage() {
  const { darkMode, theme, playbackSpeed, frequency, setTheme, setPlaybackSpeed, setFrequency, resetSettings } = useSettingsStore();

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <div className="space-y-6">
        <div className={`p-6 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <div className="flex items-center space-x-2 mb-4">
            <Palette size={24} />
            <h2 className="text-xl font-semibold">Appearance</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setTheme('light')}
                  className={`flex-1 px-4 py-2 rounded-md transition-colors ${
                    theme === 'light'
                      ? 'bg-blue-500 text-white'
                      : darkMode
                      ? 'bg-dark-bg text-dark-text'
                      : 'bg-light-bg text-light-text'
                  }`}
                >
                  Light
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`flex-1 px-4 py-2 rounded-md transition-colors ${
                    theme === 'dark'
                      ? 'bg-blue-500 text-white'
                      : darkMode
                      ? 'bg-dark-bg text-dark-text'
                      : 'bg-light-bg text-light-text'
                  }`}
                >
                  Dark
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <div className="flex items-center space-x-2 mb-4">
            <Volume2 size={24} />
            <h2 className="text-xl font-semibold">Audio Settings</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Playback Speed: {playbackSpeed}x
              </label>
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.25"
                value={playbackSpeed}
                onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs mt-1">
                <span>0.5x</span>
                <span>1x</span>
                <span>1.5x</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Frequency: {frequency} Hz
              </label>
              <input
                type="range"
                min="400"
                max="1000"
                step="50"
                value={frequency}
                onChange={(e) => setFrequency(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs mt-1">
                <span>400 Hz</span>
                <span>600 Hz</span>
                <span>1000 Hz</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={resetSettings}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
            darkMode
              ? 'bg-dark-error text-white hover:bg-dark-error/80'
              : 'bg-light-error text-white hover:bg-light-error/80'
          }`}
        >
          <RotateCcw size={16} />
          <span>Reset All Settings</span>
        </button>
      </div>
    </div>
  );
}
