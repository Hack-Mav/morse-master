import { useState } from 'react';
import { useSettingsStore } from '../stores/settingsStore';
import { useAudio } from '../hooks/useAudio';
import { Play, Square, RotateCcw } from 'lucide-react';

export function ListeningPage() {
  const { darkMode, frequency, playbackSpeed } = useSettingsStore();
  const { playMorse, stop, isPlaying } = useAudio({ frequency, speed: playbackSpeed });
  const [currentMorse, setCurrentMorse] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const morseExamples = [
    { morse: '.-', char: 'A' },
    { morse: '-...', char: 'B' },
    { morse: '-.-.', char: 'C' },
    { morse: '-..', char: 'D' },
    { morse: '.', char: 'E' },
  ];

  const handlePlay = () => {
    const random = morseExamples[Math.floor(Math.random() * morseExamples.length)];
    setCurrentMorse(random.morse);
    playMorse(random.morse);
  };

  const handleCheck = () => {
    const correct = morseExamples.find(m => m.morse === currentMorse);
    if (correct && correct.char === userInput.toUpperCase()) {
      setScore(score + 1);
    }
    setTotal(total + 1);
    setUserInput('');
    setCurrentMorse('');
  };

  const handleReset = () => {
    setScore(0);
    setTotal(0);
    setUserInput('');
    setCurrentMorse('');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Listening Practice</h1>

      <div className="space-y-6">
        <div className={`p-6 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Score: {score}/{total}</h2>
            <button
              onClick={handleReset}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                darkMode
                  ? 'bg-dark-secondary text-white hover:bg-dark-secondary/80'
                  : 'bg-light-secondary text-white hover:bg-light-secondary/80'
              }`}
            >
              <RotateCcw size={16} />
              <span>Reset</span>
            </button>
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <button
              onClick={handlePlay}
              disabled={isPlaying}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-colors ${
                darkMode
                  ? 'bg-dark-primary text-white hover:bg-dark-primary/80 disabled:opacity-50'
                  : 'bg-light-primary text-white hover:bg-light-primary/80 disabled:opacity-50'
              }`}
            >
              <Play size={20} />
              <span>Play Morse</span>
            </button>
            
            {isPlaying && (
              <button
                onClick={stop}
                className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-colors ${
                  darkMode
                    ? 'bg-dark-error text-white hover:bg-dark-error/80'
                    : 'bg-light-error text-white hover:bg-light-error/80'
                }`}
              >
                <Square size={20} />
                <span>Stop</span>
              </button>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Type the character you heard</label>
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              maxLength={1}
              className={`w-full p-3 rounded-lg border ${
                darkMode
                  ? 'bg-dark-bg border-dark-border text-dark-text'
                  : 'bg-light-bg border-light-border text-light-text'
              }`}
              placeholder="Enter single character"
            />
          </div>

          <button
            onClick={handleCheck}
            disabled={!userInput || !currentMorse}
            className={`w-full mt-4 px-6 py-3 rounded-md transition-colors ${
              darkMode
                ? 'bg-dark-success text-white hover:bg-dark-success/80 disabled:opacity-50'
                : 'bg-light-success text-white hover:bg-light-success/80 disabled:opacity-50'
            }`}
          >
            Check Answer
          </button>
        </div>

        <div className={`p-4 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <h3 className="font-semibold mb-2">Instructions</h3>
          <ul className={`list-disc list-inside space-y-1 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
            <li>Click "Play Morse" to hear a random character</li>
            <li>Type the character you heard</li>
            <li>Click "Check Answer" to verify</li>
            <li>Track your score as you practice</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
