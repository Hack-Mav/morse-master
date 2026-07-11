import { useMemo, useState } from 'react';
import { useSettingsStore } from '../../stores/settingsStore';
import { useProgressStore } from '../../stores/progressStore';
import { useAudio } from '../../hooks/useAudio';
import { CHARACTERS } from '../../data/characters';
import { calculateAccuracy, calculateWPM } from '../../utils/validation';
import { RotateCcw, Volume2, CheckCircle2, XCircle, ThumbsUp, ThumbsDown } from 'lucide-react';

const SESSION_SIZE = 20;
const MASTERY_THRESHOLD = 5;

interface Card {
  char: string;
  morse: string;
}

function generateSession(mastered: Set<string>): Card[] {
  const session: Card[] = [];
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
        session.push({ char: character.symbol, morse: character.morse });
        break;
      }
    }
  }

  return session;
}

export function FlashcardsPage() {
  const { darkMode, frequency, playbackSpeed } = useSettingsStore();
  const { masteredCharacters, updateAccuracy, addPracticeTime, addMasteredCharacter, updateStreak } = useProgressStore();
  const { playMorse } = useAudio({ frequency, speed: playbackSpeed });

  const [mode, setMode] = useState<'char-to-morse' | 'morse-to-char'>('char-to-morse');
  const [resetKey, setResetKey] = useState(0);
  const masteredSet = useMemo(() => new Set(masteredCharacters), [masteredCharacters]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const session = useMemo(() => generateSession(masteredSet), [masteredSet, resetKey]);

  const [startTime] = useState(() => Date.now());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [cardStreak, setCardStreak] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [finished, setFinished] = useState(false);
  const [sessionSummary, setSessionSummary] = useState<{ accuracy: number; wpm: number } | null>(null);

  const total = session.length;
  const currentCard = session[currentIndex];

  const handleNext = (correct: boolean) => {
    if (!currentCard || finished) return;

    const symbol = currentCard.char;
    const currentStreak = cardStreak[symbol] || 0;
    const newStreak = correct ? currentStreak + 1 : 0;
    const newCardStreak = { ...cardStreak, [symbol]: newStreak };

    if (correct) {
      setScore((prev) => prev + 1);
      setFeedback('correct');
      if (newStreak >= MASTERY_THRESHOLD) {
        addMasteredCharacter(symbol);
      }
    } else {
      setFeedback('incorrect');
    }

    setCardStreak(newCardStreak);

    setTimeout(() => {
      setFlipped(false);
      setFeedback(null);
      if (currentIndex + 1 >= total) {
        finishSession(correct, newCardStreak);
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    }, 600);
  };

  const finishSession = (lastCorrect: boolean, finalStreak: Record<string, number>) => {
    const finalScore = lastCorrect ? score + 1 : score;
    const minutes = Math.max(1, Math.round((Date.now() - startTime) / 60000));
    const accuracy = calculateAccuracy(finalScore, total);
    const wpm = calculateWPM(total, minutes);

    updateAccuracy(accuracy);
    addPracticeTime(minutes);
    updateStreak();

    if (lastCorrect && currentCard) {
      const streak = finalStreak[currentCard.char] || 0;
      if (streak >= MASTERY_THRESHOLD) {
        addMasteredCharacter(currentCard.char);
      }
    }

    setScore(finalScore);
    setSessionSummary({ accuracy, wpm });
    setFinished(true);
    setFeedback(null);
  };

  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    setCurrentIndex(0);
    setFlipped(false);
    setScore(0);
    setCardStreak({});
    setFeedback(null);
    setFinished(false);
    setSessionSummary(null);
  };

  if (finished) {
    if (!sessionSummary) return null;
    const { accuracy, wpm } = sessionSummary;

    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Flashcards</h1>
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
            aria-label="Start new flashcard session"
            className={`flex items-center space-x-2 px-6 py-3 rounded-md ${darkMode ? 'bg-dark-primary text-white' : 'bg-light-primary text-white'}`}
          >
            <RotateCcw size={20} />
            <span>Start New Session</span>
          </button>
        </div>
      </div>
    );
  }

  const cardLabel = flipped
    ? mode === 'char-to-morse'
      ? `Answer: ${currentCard?.morse}`
      : `Answer: ${currentCard?.char}`
    : mode === 'char-to-morse'
    ? `Question: ${currentCard?.char}`
    : `Question: ${currentCard?.morse}`;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Flashcards</h1>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">Mode:</span>
          <button
            onClick={() => {
              setMode('char-to-morse');
              setFlipped(false);
              setFeedback(null);
            }}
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
            onClick={() => {
              setMode('morse-to-char');
              setFlipped(false);
              setFeedback(null);
            }}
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
          Card {currentIndex + 1} of {total}
        </span>
      </div>

      <div className={`h-2 rounded-full overflow-hidden mb-6 ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
        <div
          className={`h-full transition-all duration-300 ${darkMode ? 'bg-dark-primary' : 'bg-light-primary'}`}
          style={{ width: `${((currentIndex) / total) * 100}%` }}
        />
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-label={cardLabel}
        aria-pressed={flipped}
        className={`relative h-64 cursor-pointer perspective-1000 ${
          darkMode ? 'text-dark-text' : 'text-light-text'
        }`}
        onClick={() => !finished && setFlipped(!flipped)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!finished) setFlipped(!flipped);
          }
        }}
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          <div
            className={`absolute w-full h-full backface-hidden flex items-center justify-center rounded-lg border ${
              darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
            }`}
          >
            <div className="text-center">
              <p className="text-sm mb-2">{mode === 'char-to-morse' ? 'Character' : 'Morse Code'}</p>
              <p className="text-4xl font-mono font-bold">
                {mode === 'char-to-morse' ? currentCard?.char : currentCard?.morse}
              </p>
            </div>
          </div>
          <div
            className={`absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center rounded-lg border ${
              darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
            }`}
          >
            <div className="text-center">
              <p className="text-sm mb-2">{mode === 'char-to-morse' ? 'Morse Code' : 'Character'}</p>
              <p className="text-4xl font-mono font-bold">
                {mode === 'char-to-morse' ? currentCard?.morse : currentCard?.char}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => currentCard && playMorse(currentCard.morse)}
          aria-label="Play flashcard audio"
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
          onClick={handleReset}
          aria-label="Reset flashcard session"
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

      {flipped && !finished && (
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            onClick={() => handleNext(true)}
            className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-md transition-colors ${
              darkMode
                ? 'bg-dark-success text-white hover:bg-dark-success/80'
                : 'bg-light-success text-white hover:bg-light-success/80'
            }`}
          >
            <ThumbsUp size={20} />
            <span>I knew it</span>
          </button>
          <button
            onClick={() => handleNext(false)}
            className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-md transition-colors ${
              darkMode
                ? 'bg-dark-error text-white hover:bg-dark-error/80'
                : 'bg-light-error text-white hover:bg-light-error/80'
            }`}
          >
            <ThumbsDown size={20} />
            <span>I didn't know</span>
          </button>
        </div>
      )}

      {feedback && (
        <div className={`mt-4 flex items-center space-x-2 ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
          {feedback === 'correct' ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
          <span>{feedback === 'correct' ? 'Marked as known' : 'Marked as not known'}</span>
        </div>
      )}

      <div className={`mt-6 p-4 rounded-lg border ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
        <h3 className="font-semibold mb-2">Instructions</h3>
        <ul className={`list-disc list-inside space-y-1 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
          <li>Each session has 20 cards weighted toward characters you haven't mastered</li>
          <li>Click the card to flip and reveal the answer</li>
          <li>Rate yourself with "I knew it" or "I didn't know"</li>
          <li>Get a character correct 5 times in a row to master it</li>
        </ul>
      </div>
    </div>
  );
}
