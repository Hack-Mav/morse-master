import { Link } from 'react-router-dom';
import { BookOpen, PenTool, Volume2, Layers, BarChart3 } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';

export function HomePage() {
  const { darkMode } = useSettingsStore();

  const features = [
    {
      title: 'Learn Morse Code',
      description: 'Progressive lessons from basics to advanced',
      icon: BookOpen,
      link: '/learn',
    },
    {
      title: 'Encoder',
      description: 'Convert text to Morse code',
      icon: PenTool,
      link: '/encoder',
    },
    {
      title: 'Decoder',
      description: 'Convert Morse code to text',
      icon: PenTool,
      link: '/decoder',
    },
    {
      title: 'Listening Practice',
      description: 'Train your ear with audio exercises',
      icon: Volume2,
      link: '/listening',
    },
    {
      title: 'Flashcards',
      description: 'Quick practice with flashcards',
      icon: Layers,
      link: '/flashcards',
    },
    {
      title: 'Progress',
      description: 'Track your learning journey',
      icon: BarChart3,
      link: '/progress',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to MorseMaster</h1>
        <p className={`text-lg ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
          Master Morse code through interactive lessons and practice
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              to={feature.link}
              className={`p-6 rounded-lg border transition-all hover:shadow-lg ${
                darkMode
                  ? 'bg-dark-surface border-dark-border hover:border-dark-primary'
                  : 'bg-light-surface border-light-border hover:border-light-primary'
              }`}
            >
              <div className={`mb-4 ${darkMode ? 'text-dark-primary' : 'text-light-primary'}`}>
                <Icon size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className={darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}>
                {feature.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
