import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Settings, Volume2, Layers, PenTool, BarChart3, Sun, Moon } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';

export function Navbar() {
  const { darkMode, toggleDarkMode } = useSettingsStore();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/learn', label: 'Learn', icon: BookOpen },
    { path: '/encoder', label: 'Encoder', icon: PenTool },
    { path: '/decoder', label: 'Decoder', icon: PenTool },
    { path: '/listening', label: 'Listening', icon: Volume2 },
    { path: '/flashcards', label: 'Flashcards', icon: Layers },
    { path: '/progress', label: 'Progress', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className={`border-b ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold">
            MorseMaster
          </Link>
          
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? darkMode
                        ? 'bg-dark-primary text-white'
                        : 'bg-light-primary text-white'
                      : darkMode
                      ? 'text-dark-text hover:bg-dark-bg'
                      : 'text-light-text hover:bg-light-bg'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-md transition-colors ${
              darkMode
                ? 'text-dark-text hover:bg-dark-bg'
                : 'text-light-text hover:bg-light-bg'
            }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
