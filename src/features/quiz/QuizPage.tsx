import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLessonStore } from '../../stores/lessonStore';
import { useProgressStore } from '../../stores/progressStore';
import { useSettingsStore } from '../../stores/settingsStore';
import { useAudio } from '../../hooks/useAudio';
import { generateQuiz } from '../../data/quizzes';
import { calculateAccuracy } from '../../utils/validation';
import { CheckCircle2, XCircle, Play, ArrowRight, Trophy } from 'lucide-react';

const PASS_THRESHOLD = 0.9;

export function QuizPage() {
  const navigate = useNavigate();
  const { currentLesson, getLessonById, completeLesson } = useLessonStore();
  const { updateAccuracy, addPracticeTime, addMasteredCharacter, updateStreak } = useProgressStore();
  const { darkMode, frequency, playbackSpeed } = useSettingsStore();
  const { playMorse, isPlaying } = useAudio({ frequency, speed: playbackSpeed });

  const lesson = getLessonById(currentLesson);
  const quiz = useMemo(() => {
    if (!lesson) return null;
    const characterSymbols = lesson.characters.map((c) => c.symbol);
    return generateQuiz(lesson.id, characterSymbols);
  }, [lesson]);

  const [startTime] = useState(() => Date.now());
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const currentQuestion = quiz?.questions[index];
  const score = answers.filter(Boolean).length;
  const total = quiz?.questions.length ?? 0;

  useEffect(() => {
    if (currentQuestion?.type === 'audio') {
      playMorse(currentQuestion.morse);
    }
  }, [currentQuestion, playMorse]);

  if (!lesson || !quiz || !currentQuestion) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold mb-4">No lesson selected</h1>
        <p className={`mb-6 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
          Choose a lesson from the Learn page to start a quiz.
        </p>
        <button
          onClick={() => navigate('/learn')}
          aria-label="Go to Learn page"
          className={`px-6 py-2 rounded-md ${darkMode ? 'bg-dark-primary text-white' : 'bg-light-primary text-white'}`}
        >
          Go to Learn
        </button>
      </div>
    );
  }

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
  };

  const handleNext = () => {
    const isCorrect = selected === currentQuestion.correctAnswer;
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);

    if (isCorrect) {
      addMasteredCharacter(currentQuestion.character);
    }

    if (index + 1 >= quiz.questions.length) {
      finishQuiz(newAnswers);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const finishQuiz = (finalAnswers: boolean[]) => {
    const finalScore = finalAnswers.filter(Boolean).length;
    const accuracy = calculateAccuracy(finalScore, quiz.questions.length);
    const minutes = Math.max(1, Math.round((Date.now() - startTime) / 60000));

    updateAccuracy(accuracy);
    addPracticeTime(minutes);
    updateStreak();

    if (finalScore / quiz.questions.length >= PASS_THRESHOLD) {
      completeLesson(lesson.id);
    }

    setFinished(true);
  };

  const accuracy = calculateAccuracy(score, total);
  const passed = score / total >= PASS_THRESHOLD;

  if (finished) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Quiz Complete</h1>
        <div className={`p-6 rounded-lg border text-center ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
          <Trophy size={48} className={`mx-auto mb-4 ${passed ? 'text-yellow-500' : darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`} />
          <h2 className="text-2xl font-semibold mb-2">
            {passed ? 'Lesson Complete!' : 'Keep Practicing'}
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
            You scored {score} / {total} ({accuracy}% accuracy)
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate('/learn')}
              aria-label="Back to lessons"
              className={`px-6 py-2 rounded-md ${darkMode ? 'bg-dark-primary text-white' : 'bg-light-primary text-white'}`}
            >
              Back to Lessons
            </button>
            <button
              onClick={() => navigate('/progress')}
              aria-label="View progress"
              className={`px-6 py-2 rounded-md ${darkMode ? 'bg-dark-secondary text-white' : 'bg-light-secondary text-white'}`}
            >
              View Progress
            </button>
          </div>
        </div>
      </div>
    );
  }

  const prompt =
    currentQuestion.type === 'identify-character'
      ? 'Which character is this Morse code?'
      : currentQuestion.type === 'identify-morse'
      ? `What is the Morse code for "${currentQuestion.character}"?`
      : 'Listen to the audio and identify the character.';

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">{lesson.title} Quiz</h1>
        <span className={`text-sm font-medium ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
          Question {index + 1} of {total}
        </span>
      </div>

      <div className={`mb-6 h-2 rounded-full overflow-hidden ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
        <div
          className={`h-full transition-all duration-300 ${darkMode ? 'bg-dark-primary' : 'bg-light-primary'}`}
          style={{ width: `${((index) / total) * 100}%` }}
        />
      </div>

      <div className={`p-6 rounded-lg border mb-6 ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
        <p className={`text-lg mb-4 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>{prompt}</p>

        {currentQuestion.type !== 'audio' ? (
          <div className={`text-4xl font-mono font-bold mb-6 text-center ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
            {currentQuestion.type === 'identify-character' ? currentQuestion.morse : currentQuestion.character}
          </div>
        ) : (
          <button
            onClick={() => playMorse(currentQuestion.morse)}
            disabled={isPlaying}
            aria-label="Play Morse audio again"
            className={`mx-auto flex items-center space-x-2 px-6 py-3 rounded-md mb-6 ${darkMode ? 'bg-dark-primary text-white' : 'bg-light-primary text-white'}`}
          >
            <Play size={20} />
            <span>Play Again</span>
          </button>
        )}

        <div className="grid grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => {
            const isSelected = selected === option;
            const isCorrect = option === currentQuestion.correctAnswer;
            const showResult = selected !== null;

            let buttonClass = `p-4 rounded-lg border text-lg font-mono transition-colors ${
              darkMode ? 'bg-dark-bg border-dark-border hover:bg-dark-primary/20' : 'bg-light-bg border-light-border hover:bg-light-primary/20'
            }`;

            if (showResult) {
              if (isCorrect) {
                buttonClass = `p-4 rounded-lg border text-lg font-mono bg-green-500/20 border-green-500 text-green-700 dark:text-green-400`;
              } else if (isSelected) {
                buttonClass = `p-4 rounded-lg border text-lg font-mono bg-red-500/20 border-red-500 text-red-700 dark:text-red-400`;
              } else {
                buttonClass = `p-4 rounded-lg border text-lg font-mono opacity-50 ${darkMode ? 'bg-dark-bg border-dark-border' : 'bg-light-bg border-light-border'}`;
              }
            }

            return (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                disabled={selected !== null}
                className={buttonClass}
              >
                <span className="flex items-center justify-center space-x-2">
                  {showResult && isCorrect && <CheckCircle2 size={20} className="text-green-500" />}
                  {showResult && isSelected && !isCorrect && <XCircle size={20} className="text-red-500" />}
                  <span>{option}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={selected === null}
          aria-label={index + 1 === total ? 'Finish quiz' : 'Next question'}
          className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-colors ${
            selected === null
              ? 'opacity-50 cursor-not-allowed'
              : darkMode
              ? 'bg-dark-primary text-white hover:bg-dark-primary/80'
              : 'bg-light-primary text-white hover:bg-light-primary/80'
          }`}
        >
          <span>{index + 1 === total ? 'Finish' : 'Next'}</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
