import { useLessonStore } from '../stores/lessonStore';
import { useSettingsStore } from '../stores/settingsStore';
import { useAudio } from '../hooks/useAudio';
import { Play, CheckCircle2, Lock } from 'lucide-react';
import { CustomTooltip } from '../components/Tooltip';

export function LearnPage() {
  const { lessons, currentLesson, setCurrentLesson } = useLessonStore();
  const { darkMode, frequency, playbackSpeed } = useSettingsStore();
  const { playMorse, isPlaying } = useAudio({ frequency, speed: playbackSpeed });

  const handlePlayCharacter = (morse: string) => {
    playMorse(morse);
  };

  const handleStartLesson = (lessonId: number) => {
    setCurrentLesson(lessonId);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Learn Morse Code</h1>
      
      <div className="mb-8">
        <p className={darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}>
          Progress through 12 lessons to master Morse code. Complete each lesson with 90% accuracy to unlock the next.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => {
          const isLocked = lesson.id > currentLesson && !lesson.completed;
          const isCurrent = lesson.id === currentLesson;
          
          return (
            <div
              key={lesson.id}
              className={`p-6 rounded-lg border transition-all ${
                darkMode
                  ? 'bg-dark-surface border-dark-border'
                  : 'bg-light-surface border-light-border'
              } ${isCurrent ? 'ring-2 ring-primary' : ''}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
                  <p className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
                    {lesson.description}
                  </p>
                </div>
                {isLocked ? (
                  <CustomTooltip content="Complete previous lesson to unlock" side="top">
                    <Lock size={20} className={darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'} />
                  </CustomTooltip>
                ) : lesson.completed ? (
                  <CustomTooltip content="Lesson completed" side="top">
                    <CheckCircle2 size={20} className="text-green-500" />
                  </CustomTooltip>
                ) : null}
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Characters:</p>
                <div className="flex flex-wrap gap-2">
                  {lesson.characters.map((char) => (
                    <button
                      key={char.symbol}
                      onClick={() => handlePlayCharacter(char.morse)}
                      disabled={isPlaying || isLocked}
                      className={`px-3 py-1 rounded text-sm font-mono transition-colors ${
                        darkMode
                          ? 'bg-dark-bg hover:bg-dark-primary'
                          : 'bg-light-bg hover:bg-light-primary'
                      } ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                      title={`${char.symbol} = ${char.morse}`}
                    >
                      {char.symbol}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
                  {lesson.characters.length} characters
                </span>
                {!isLocked && !lesson.completed && (
                  <button
                    onClick={() => handleStartLesson(lesson.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                      darkMode
                        ? 'bg-dark-primary text-white hover:bg-dark-primary/80'
                        : 'bg-light-primary text-white hover:bg-light-primary/80'
                    }`}
                  >
                    <Play size={16} />
                    <span>Start</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
