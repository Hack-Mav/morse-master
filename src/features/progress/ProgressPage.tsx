import { useProgressStore } from '../../stores/progressStore';
import { useSettingsStore } from '../../stores/settingsStore';
import { useLessonStore } from '../../stores/lessonStore';
import { Trophy, Clock, Target, Flame } from 'lucide-react';

export function ProgressPage() {
  const { darkMode } = useSettingsStore();
  const { accuracy, streak, masteredCharacters, totalPracticeMinutes } = useProgressStore();
  const { lessons } = useLessonStore();

  const completedLessons = lessons.filter(l => l.completed).length;
  const totalLessons = lessons.length;

  const stats = [
    {
      label: 'Current Streak',
      value: `${streak} days`,
      icon: Flame,
      color: 'text-orange-500',
    },
    {
      label: 'Accuracy',
      value: `${accuracy}%`,
      icon: Target,
      color: 'text-blue-500',
    },
    {
      label: 'Lessons Completed',
      value: `${completedLessons}/${totalLessons}`,
      icon: Trophy,
      color: 'text-yellow-500',
    },
    {
      label: 'Practice Time',
      value: `${Math.floor(totalPracticeMinutes)} min`,
      icon: Clock,
      color: 'text-green-500',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Progress</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`p-6 rounded-lg border ${
                darkMode
                  ? 'bg-dark-surface border-dark-border'
                  : 'bg-light-surface border-light-border'
              }`}
            >
              <div className={`mb-2 ${stat.color}`}>
                <Icon size={32} />
              </div>
              <p className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
                {stat.label}
              </p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className={`p-6 rounded-lg border mb-6 ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
      }`}>
        <h2 className="text-xl font-semibold mb-4">Mastered Characters</h2>
        {masteredCharacters.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {masteredCharacters.map((char) => (
              <span
                key={char}
                className={`px-3 py-1 rounded-md font-mono ${
                  darkMode
                    ? 'bg-dark-primary text-white'
                    : 'bg-light-primary text-white'
                }`}
              >
                {char}
              </span>
            ))}
          </div>
        ) : (
          <p className={darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}>
            No characters mastered yet. Keep practicing!
          </p>
        )}
      </div>

      <div className={`p-6 rounded-lg border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
      }`}>
        <h2 className="text-xl font-semibold mb-4">Lesson Progress</h2>
        <div className="space-y-3">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="flex items-center justify-between p-3 rounded-md border"
            >
              <div>
                <p className="font-medium">{lesson.title}</p>
                <p className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
                  {lesson.characters.length} characters
                </p>
              </div>
              <div className={`px-3 py-1 rounded-md text-sm ${
                lesson.completed
                  ? darkMode
                    ? 'bg-dark-success text-white'
                    : 'bg-light-success text-white'
                  : darkMode
                  ? 'bg-dark-bg text-dark-textMuted'
                  : 'bg-light-bg text-light-textMuted'
              }`}>
                {lesson.completed ? 'Completed' : 'Not Started'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
