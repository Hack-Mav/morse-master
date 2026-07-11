import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { HomePage } from '../pages/HomePage';
import { LearnPage } from '../pages/LearnPage';
import { EncoderPage } from '../pages/EncoderPage';
import { DecoderPage } from '../pages/DecoderPage';
import { ListeningPage } from '../pages/ListeningPage';
import { FlashcardsPage } from '../pages/FlashcardsPage';
import { QuizPage } from '../pages/QuizPage';
import { PracticePage } from '../pages/PracticePage';
import { ProgressPage } from '../pages/ProgressPage';
import { SettingsPage } from '../pages/SettingsPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="learn" element={<LearnPage />} />
          <Route path="encoder" element={<EncoderPage />} />
          <Route path="decoder" element={<DecoderPage />} />
          <Route path="practice" element={<PracticePage />} />
          <Route path="listening" element={<ListeningPage />} />
          <Route path="flashcards" element={<FlashcardsPage />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
