import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useSettingsStore } from '../stores/settingsStore';

export function MainLayout() {
  const { darkMode } = useSettingsStore();

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="container mx-auto px-4 py-8 flex-grow max-w-6xl">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
