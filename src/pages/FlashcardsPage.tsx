import { useState } from 'react';
import { useSettingsStore } from '../stores/settingsStore';
import { useAudio } from '../hooks/useAudio';
import { RotateCcw, Volume2 } from 'lucide-react';

export function FlashcardsPage() {
  const { darkMode, frequency, playbackSpeed } = useSettingsStore();
  const { playMorse } = useAudio({ frequency, speed: playbackSpeed });
  const [flipped, setFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState<'char-to-morse' | 'morse-to-char'>('char-to-morse');

  const cards = [
    { char: 'A', morse: '.-' },
    { char: 'B', morse: '-...' },
    { char: 'C', morse: '-.-.' },
    { char: 'D', morse: '-..' },
    { char: 'E', morse: '.' },
  ];

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setFlipped(false);
    setCurrentIndex((currentIndex + 1) % cards.length);
  };

  const handlePrevious = () => {
    setFlipped(false);
    setCurrentIndex((currentIndex - 1 + cards.length) % cards.length);
  };

  const handlePlay = () => {
    playMorse(currentCard.morse);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Flashcards</h1>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Mode:</span>
            <button
              onClick={() => setMode('char-to-morse')}
              className={`px-3 py-1 rounded-md text-sm transition-colors ${
                mode === 'char-to-morse'
                  ? darkMode
                    ? 'bg-dark-primary text-white'
                    : 'bg-light-primary text-white'
                  : darkMode
                  ? 'bg-dark-bg text-dark-text'
                  : 'bg-light-bg text-light-text'
              }`}
            >
              Character → Morse
            </button>
            <button
              onClick={() => setMode('morse-to-char')}
              className={`px-3 py-1 rounded-md text-sm transition-colors ${
                mode === 'morse-to-char'
                  ? darkMode
                    ? 'bg-dark-primary text-white'
                    : 'bg-light-primary text-white'
                  : darkMode
                  ? 'bg-dark-bg text-dark-text'
                  : 'bg-light-bg text-light-text'
              }`}
            >
              Morse → Character
            </button>
          </div>
          <span className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
            Card {currentIndex + 1} of {cards.length}
          </span>
        </div>

        <div
          className={`relative h-64 cursor-pointer perspective-1000 ${
            darkMode ? 'text-dark-text' : 'text-light-text'
          }`}
          onClick={() => setFlipped(!flipped)}
        >
          <div
            className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            <div
              className={`absolute w-full h-full backface-hidden flex items-center justify-center rounded-lg border ${
                darkMode
                  ? 'bg-dark-surface border-dark-border'
                  : 'bg-light-surface border-light-border'
              }`}
            >
              <div className="text-center">
                <p className="text-sm mb-2">{mode === 'char-to-morse' ? 'Character' : 'Morse Code'}</p>
                <p className="text-4xl font-mono font-bold">
                  {mode === 'char-to-morse' ? currentCard.char : currentCard.morse}
                </p>
              </div>
            </div>
            <div
              className={`absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center rounded-lg border ${
                darkMode
                  ? 'bg-dark-surface border-dark-border'
                  : 'bg-light-surface border-light-border'
              }`}
            >
              <div className="text-center">
                <p className="text-sm mb-2">{mode === 'char-to-morse' ? 'Morse Code' : 'Character'}</p>
                <p className="text-4xl font-mono font-bold">
                  {mode === 'char-to-morse' ? currentCard.morse : currentCard.char}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              darkMode
                ? 'bg-dark-secondary text-white hover:bg-dark-secondary/80'
                : 'bg-light-secondary text-white hover:bg-light-secondary/80'
            }`}
          >
            <RotateCcw size={16} />
            <span>Previous</span>
          </button>

          <button
            onClick={handlePlay}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              darkMode
                ? 'bg-dark-primary text-white hover:bg-dark-primary/80'
                : 'bg-light-primary text-white hover:bg-light-primary/80'
            }`}
          >
            <Volume2 size={16} />
            <span>Play Audio</span>
          </button>

          <button
            onClick={handleNext}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              darkMode
                ? 'bg-dark-secondary text-white hover:bg-dark-secondary/80'
                : 'bg-light-secondary text-white hover:bg-light-secondary/80'
            }`}
          >
            <span>Next</span>
            <RotateCcw size={16} className="rotate-180" />
          </button>
        </div>

        <div className={`p-4 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <h3 className="font-semibold mb-2">Instructions</h3>
          <ul className={`list-disc list-inside space-y-1 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
            <li>Click the card to flip it and see the answer</li>
            <li>Use "Play Audio" to hear the Morse code</li>
            <li>Navigate between cards with Previous/Next</li>
            <li>Switch between Character→Morse and Morse→Character modes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
