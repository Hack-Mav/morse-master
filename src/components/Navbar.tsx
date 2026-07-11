import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Settings, Volume2, PenTool, BarChart3, Sun, Moon, ChevronDown, Menu, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';
import { useState } from 'react';
import { CustomTooltip } from './Tooltip';

interface SubNavItem {
  path: string;
  label: string;
}

interface NavItem {
  path?: string;
  label: string;
  icon: LucideIcon;
  subItems?: SubNavItem[];
}

export function Navbar() {
  const { darkMode, toggleDarkMode } = useSettingsStore();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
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
        { path: '/practice', label: 'Overview' },
        { path: '/listening', label: 'Listening' },
        { path: '/flashcards', label: 'Flashcards' }
      ]
    },
    { path: '/progress', label: 'Progress', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  const renderNavItem = (item: NavItem, isMobile = false) => {
    const Icon = item.icon;
    const hasSubItems = 'subItems' in item;
    const isActive = hasSubItems
      ? item.subItems?.some((sub) => location.pathname === sub.path) ?? false
      : item.path ? location.pathname === item.path : false;
    const isDropdownOpen = openDropdown === item.label;
    const menuId = `${item.label}-menu`;
    const buttonId = `${item.label}-button`;

    const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpenDropdown(null);
        document.getElementById(buttonId)?.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOpenDropdown(item.label);
        setTimeout(() => {
          const menu = document.getElementById(menuId);
          const firstLink = menu?.querySelector('a') as HTMLElement | null;
          firstLink?.focus();
        }, 0);
      }
    };

    if (hasSubItems) {
      return (
        <div
          key={item.label}
          className={`relative ${isMobile ? 'w-full' : ''}`}
        >
          <button
            id={buttonId}
            type="button"
            aria-haspopup="true"
            aria-expanded={isDropdownOpen}
            aria-controls={menuId}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => setOpenDropdown(isDropdownOpen ? null : item.label)}
            onKeyDown={handleDropdownKeyDown}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${isMobile ? 'w-full justify-between' : ''} ${
              isActive
                ? darkMode
                  ? 'bg-dark-primary text-white'
                  : 'bg-light-primary text-white'
                : darkMode
                ? 'text-dark-text hover:bg-dark-bg'
                : 'text-light-text hover:bg-light-bg'
            }`}
          >
            <span className="flex items-center space-x-2">
              <Icon size={18} />
              <span>{item.label}</span>
            </span>
            <ChevronDown size={14} />
          </button>
          {isDropdownOpen && (
            <div
              id={menuId}
              className={`${isMobile ? 'relative mt-1 pl-4' : 'absolute top-full left-0 mt-1'} py-2 rounded-md border shadow-lg z-50 min-w-[160px] ${
                darkMode
                  ? 'bg-dark-surface border-dark-border'
                  : 'bg-light-surface border-light-border'
              }`}
              onKeyDown={handleDropdownKeyDown}
            >
              {item.subItems?.map((subItem) => {
                const isSubActive = location.pathname === subItem.path;
                return (
                  <Link
                    key={subItem.path}
                    to={subItem.path}
                    aria-current={isSubActive ? 'page' : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-2 transition-colors ${
                      isSubActive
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
                );
              })}
            </div>
          )}
        </div>
      );
    }

    if (!item.path) return null;

    return (
      <Link
        key={item.path}
        to={item.path}
        aria-current={isActive ? 'page' : undefined}
        onClick={() => setIsMobileMenuOpen(false)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${isMobile ? 'w-full' : ''} ${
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
  };

  return (
    <header className={`border-b ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'}`}>
      <nav aria-label="Main" className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold">
            MorseMaster
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => renderNavItem(item, false))}
          </div>

          <div className="flex items-center space-x-2">
            <CustomTooltip content={darkMode ? 'Switch to light mode' : 'Switch to dark mode'} side="bottom">
              <button
                type="button"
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

            <button
              type="button"
              className="md:hidden p-2 rounded-md transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden pb-4 space-y-1">
            {navItems.map((item) => renderNavItem(item, true))}
          </div>
        )}
      </nav>
    </header>
  );
}
