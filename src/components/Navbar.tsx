import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Settings, Volume2, PenTool, BarChart3, Sun, Moon, ChevronDown } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';
import { useState } from 'react';
import { CustomTooltip } from './Tooltip';

export function Navbar() {
  const { darkMode, toggleDarkMode } = useSettingsStore();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/learn', label: 'Learn', icon: BookOpen },
    { 
      label: 'Translator', 
      icon: PenTool,
      subItems: [
        { path: '/encoder', label: 'Encoder' },
        { path: '/decoder', label: 'Decoder' }
      ]
    },
    { 
      label: 'Practice', 
      icon: Volume2,
      subItems: [
        { path: '/listening', label: 'Listening' },
        { path: '/flashcards', label: 'Flashcards' }
      ]
    },
    { path: '/progress', label: 'Progress', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className={`border-b ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold">
            MorseMaster
          </Link>
          
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const hasSubItems = 'subItems' in item;
              const isActive = hasSubItems 
                ? item.subItems?.some((sub: any) => location.pathname === sub.path)
                : location.pathname === item.path;
              const isDropdownOpen = openDropdown === item.label;

              if (hasSubItems) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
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
                      <ChevronDown size={14} />
                    </button>
                    {isDropdownOpen && (
                      <div className={`absolute top-full left-0 mt-1 py-2 rounded-md border shadow-lg z-50 min-w-[160px] ${
                        darkMode 
                          ? 'bg-dark-surface border-dark-border' 
                          : 'bg-light-surface border-light-border'
                      }`}>
                        {item.subItems?.map((subItem: any) => (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className={`block px-4 py-2 transition-colors ${
                              location.pathname === subItem.path
                                ? darkMode
                                  ? 'bg-dark-primary text-white'
                                  : 'bg-light-primary text-white'
                                : darkMode
                                ? 'text-dark-text hover:bg-dark-bg'
                                : 'text-light-text hover:bg-light-bg'
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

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

          <CustomTooltip content={darkMode ? 'Switch to light mode' : 'Switch to dark mode'} side="bottom">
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
          </CustomTooltip>
        </div>
      </div>
    </nav>
  );
}
