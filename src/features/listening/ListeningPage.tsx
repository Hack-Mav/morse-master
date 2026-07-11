import { useEffect, useMemo, useState } from 'react';
import { useSettingsStore } from '../../stores/settingsStore';
import { useProgressStore } from '../../stores/progressStore';
import { useAudio } from '../../hooks/useAudio';
import { CHARACTERS } from '../../data/characters';
import { calculateAccuracy, calculateWPM } from '../../utils/validation';
import { Play, Square, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

const SESSION_SIZE = 20;

interface SessionItem {
  morse: string;
  char: string;
}

function generateSession(mastered: Set<string>): SessionItem[] {
  const session: SessionItem[] = [];
  const weighted = CHARACTERS.map((c) => ({
    ...c,
    weight: mastered.has(c.symbol) ? 1 : 2,
  }));
  const totalWeight = weighted.reduce((sum, c) => sum + c.weight, 0);

  for (let i = 0; i < SESSION_SIZE; i++) {
    let random = Math.random() * totalWeight;
    for (const character of weighted) {
      random -= character.weight;
      if (random <= 0) {
        session.push({ morse: character.morse, char: character.symbol });
        break;
      }
    }
  }

  return session;
}

export function ListeningPage() {
  const { darkMode, frequency, playbackSpeed } = useSettingsStore();
  const { masteredCharacters, updateAccuracy, addPracticeTime, addMasteredCharacter, updateStreak } = useProgressStore();
  const { playMorse, stop, isPlaying } = useAudio({ frequency, speed: playbackSpeed });

  const [resetKey, setResetKey] = useState(0);
  const masteredSet = useMemo(() => new Set(masteredCharacters), [masteredCharacters]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const session = useMemo(() => generateSession(masteredSet), [masteredSet, resetKey]);

  const [startTime] = useState(() => Date.now());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [finished, setFinished] = useState(false);
  const [sessionSummary, setSessionSummary] = useState<{ accuracy: number; wpm: number } | null>(null);

  const currentItem = session[currentIndex];
  const total = session.length;

  useEffect(() => {
    if (currentItem && !finished) {
      playMorse(currentItem.morse);
    }
  }, [currentItem, finished, playMorse]);

  const handleCheck = () => {
    if (!currentItem || finished) return;

    const isCorrect = userInput.toUpperCase() === currentItem.char;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback('correct');
      addMasteredCharacter(currentItem.char);
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      if (currentIndex + 1 >= total) {
        finishSession(isCorrect);
      } else {
        setCurrentIndex((prev) => prev + 1);
        setUserInput('');
        setFeedback(null);
      }
    }, 600);
  };

  const finishSession = (lastCorrect: boolean) => {
    const finalScore = lastCorrect ? score + 1 : score;
    const minutes = Math.max(1, Math.round((Date.now() - startTime) / 60000));
    const accuracy = calculateAccuracy(finalScore, total);
    const wpm = calculateWPM(total, minutes);

    updateAccuracy(accuracy);
    addPracticeTime(minutes);
    updateStreak();
    if (lastCorrect && currentItem) {
      addMasteredCharacter(currentItem.char);
    }

    setScore(finalScore);
    setSessionSummary({ accuracy, wpm });
    setFinished(true);
    setFeedback(null);
    setUserInput('');
  };

  const handleReset = () => {
    stop();
    setResetKey((prev) => prev + 1);
    setCurrentIndex(0);
    setUserInput('');
    setScore(0);
    setFeedback(null);
    setFinished(false);
    setSessionSummary(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCheck();
    }
  };

  if (finished) {
    if (!sessionSummary) return null;
    const { accuracy, wpm } = sessionSummary;

    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Listening Practice</h1>
        <div className={`p-6 rounded-lg border ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
          <h2 className="text-2xl font-semibold mb-4">Session Complete</h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className={`p-4 rounded-lg text-center ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
              <p className="text-sm text-muted mb-1">Score</p>
              <p className="text-2xl font-bold">{score}/{total}</p>
            </div>
            <div className={`p-4 rounded-lg text-center ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
              <p className="text-sm text-muted mb-1">Accuracy</p>
              <p className="text-2xl font-bold">{accuracy}%</p>
            </div>
            <div className={`p-4 rounded-lg text-center ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
              <p className="text-sm text-muted mb-1">WPM</p>
              <p className="text-2xl font-bold">{wpm}</p>
            </div>
          </div>
          <button
            onClick={handleReset}
            aria-label="Start new listening session"
            className={`flex items-center space-x-2 px-6 py-3 rounded-md ${darkMode ? 'bg-dark-primary text-white' : 'bg-light-primary text-white'}`}
          >
            <RotateCcw size={20} />
            <span>Start New Session</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Listening Practice</h1>

      <div className={`p-6 rounded-lg border ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">Score: {score}/{currentIndex}</h2>
            <p className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
              Character {currentIndex + 1} of {total}
            </p>
          </div>
          <button
            onClick={handleReset}
            aria-label="Reset listening session"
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

        <div className={`h-2 rounded-full overflow-hidden mb-6 ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
          <div
            className={`h-full transition-all duration-300 ${darkMode ? 'bg-dark-primary' : 'bg-light-primary'}`}
            style={{ width: `${((currentIndex) / total) * 100}%` }}
          />
        </div>

        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => currentItem && playMorse(currentItem.morse)}
            disabled={isPlaying}
            aria-label="Play Morse code"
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
              aria-label="Stop Morse playback"
              className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-colors ${
                darkMode ? 'bg-dark-error text-white hover:bg-dark-error/80' : 'bg-light-error text-white hover:bg-light-error/80'
              }`}
            >
              <Square size={20} />
              <span>Stop</span>
            </button>
          )}
        </div>

        <div>
          <label htmlFor="listening-input" className="block text-sm font-medium mb-2">Type the character you heard</label>
          <input
            id="listening-input"
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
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
          disabled={!userInput || !currentItem}
          aria-label="Check answer"
          className={`w-full mt-4 px-6 py-3 rounded-md transition-colors ${
            darkMode
              ? 'bg-dark-success text-white hover:bg-dark-success/80 disabled:opacity-50'
              : 'bg-light-success text-white hover:bg-light-success/80 disabled:opacity-50'
          }`}
        >
          Check Answer
        </button>

        {feedback && (
          <div className={`mt-4 flex items-center space-x-2 ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
            {feedback === 'correct' ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
            <span>{feedback === 'correct' ? 'Correct!' : `Incorrect. It was ${currentItem?.char}`}</span>
          </div>
        )}
      </div>

      <div className={`mt-6 p-4 rounded-lg border ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
        <h3 className="font-semibold mb-2">Instructions</h3>
        <ul className={`list-disc list-inside space-y-1 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
          <li>Each session has 20 characters weighted toward ones you haven't mastered</li>
          <li>Type the character you hear and press Enter or Check Answer</li>
          <li>Your accuracy, WPM, and practice time are saved to progress</li>
        </ul>
      </div>
    </div>
  );
}
