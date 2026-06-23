import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { useSettingsStore } from '../stores/settingsStore';

export function MainLayout() {
  const { darkMode } = useSettingsStore();

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'}`}>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
