import { Heart, ExternalLink } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';

export function Footer() {
  const { darkMode } = useSettingsStore();

  return (
    <footer className={`border-t mt-auto ${
      darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
    }`}>
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
            <p>&copy; 2026 MorseMaster. Learn Morse code interactively.</p>
          </div>
          
          <div className={`flex items-center space-x-4 text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
            <a
              href="https://github.com/Hack-Mav/morse-master"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-1 hover:underline transition-colors ${
                darkMode ? 'text-dark-textMuted hover:text-dark-primary' : 'text-light-textMuted hover:text-light-primary'
              }`}
            >
              <ExternalLink size={16} />
              <span>GitHub</span>
            </a>
            <span className="flex items-center space-x-1">
              Made with <Heart size={14} className="text-red-500 fill-red-500" /> for Morse enthusiasts
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
