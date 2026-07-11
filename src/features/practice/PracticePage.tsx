import { Link } from 'react-router-dom';
import { useSettingsStore } from '../../stores/settingsStore';
import { Headphones, Layers, Target, BookOpen } from 'lucide-react';

export function PracticePage() {
  const { darkMode } = useSettingsStore();

  const modes = [
    {
      title: 'Listening',
      description: 'Train your ear with 20-character audio sessions.',
      icon: Headphones,
      link: '/listening',
      color: darkMode ? 'bg-dark-primary' : 'bg-light-primary',
    },
    {
      title: 'Flashcards',
      description: 'Review characters with 20-card sessions and track mastery.',
      icon: Layers,
      link: '/flashcards',
      color: darkMode ? 'bg-dark-secondary' : 'bg-light-secondary',
    },
    {
      title: 'Quiz',
      description: 'Test your knowledge with the current lesson.',
      icon: Target,
      link: '/quiz',
      color: darkMode ? 'bg-dark-success' : 'bg-light-success',
    },
    {
      title: 'Learn',
      description: 'Progress through lessons and unlock new characters.',
      icon: BookOpen,
      link: '/learn',
      color: darkMode ? 'bg-dark-warning' : 'bg-light-warning',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Practice</h1>
      <p className={`mb-8 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
        Choose a practice mode to improve your Morse code skills.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modes.map((mode) => {
          const Icon = mode.icon;
          return (
            <Link
              key={mode.title}
              to={mode.link}
              className={`p-6 rounded-lg border transition-transform hover:scale-[1.02] ${
                darkMode ? 'bg-dark-surface border-dark-border hover:border-dark-primary' : 'bg-light-surface border-light-border hover:border-light-primary'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg text-white ${mode.color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-2">{mode.title}</h2>
                  <p className={`${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
                    {mode.description}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
