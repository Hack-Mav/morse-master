import { useSettingsStore } from '../../stores/settingsStore';
import { Volume2, Palette, RotateCcw } from 'lucide-react';
import { ConfirmDialog } from '../../components/ConfirmDialog';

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
              <p className="block text-sm font-medium mb-2">Theme</p>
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
              <label htmlFor="playback-speed" className="block text-sm font-medium mb-2">
                Playback Speed: {playbackSpeed}x
              </label>
              <input
                id="playback-speed"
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
              <label htmlFor="frequency" className="block text-sm font-medium mb-2">
                Frequency: {frequency} Hz
              </label>
              <input
                id="frequency"
                type="range"
                min="400"
                max="1000"
                step="50"
                value={frequency}
                onChange={(e) => setFrequency(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="relative text-xs mt-1">
                <span className="absolute left-0">400 Hz</span>
                <span className="absolute left-1/3 -translate-x-1/2">600 Hz</span>
                <span className="absolute left-2/3 -translate-x-1/2">800 Hz</span>
                <span className="absolute right-0">1000 Hz</span>
              </div>
            </div>
          </div>
        </div>

        <ConfirmDialog
          title="Reset All Settings"
          description="This will restore all settings to their default values. This action cannot be undone."
          onConfirm={resetSettings}
          confirmText="Reset"
          cancelText="Cancel"
        >
          <button
            aria-label="Reset all settings to defaults"
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              darkMode
                ? 'bg-dark-error text-white hover:bg-dark-error/80'
                : 'bg-light-error text-white hover:bg-light-error/80'
            }`}
          >
            <RotateCcw size={16} />
            <span>Reset All Settings</span>
          </button>
        </ConfirmDialog>
      </div>
    </div>
  );
}
