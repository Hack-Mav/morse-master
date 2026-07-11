import { Link } from 'react-router-dom';
import { BookOpen, PenTool, Volume2, Layers, BarChart3, Flame, Award, Clock, Target, Zap, Play, Lightbulb } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';
import { useProgressStore } from '../stores/progressStore';
import { useLessonStore } from '../stores/lessonStore';
import { encodeToMorse } from '../utils/encoder';
import { decodeFromMorse } from '../utils/decoder';
import { useState, useEffect, useMemo } from 'react';

export function HomePage() {
  const { darkMode } = useSettingsStore();
  const { streak, masteredCharacters, totalPracticeMinutes, accuracy } = useProgressStore();
  const { currentLesson, getLessonById } = useLessonStore();
  const [translatorInput, setTranslatorInput] = useState('');
  const [translatorMode, setTranslatorMode] = useState<'text' | 'morse'>('text');

  const currentLessonData = getLessonById(currentLesson);
  const isMorseInput = translatorMode === 'morse';
  const translatorOutput = isMorseInput 
    ? decodeFromMorse(translatorInput)
    : encodeToMorse(translatorInput);

  const [currentFactIndex, setCurrentFactIndex] = useState(0);

  const morseFacts = useMemo(() => [
    "Morse code was invented by Samuel Morse in the 1830s.",
    "The most common letter in English, 'E', is just a single dot in Morse code.",
    "SOS (··· --- ···) was chosen because it's easy to transmit and recognize.",
    "The original Morse code had numbers longer than letters to reduce errors.",
    "Morse code is still used by amateur radio operators worldwide.",
    "The letter 'Q' (--- ·) is used as a prosign to start a transmission.",
    "The distress signal CQD was used before SOS became standard.",
    "Morse code can be transmitted using light, sound, or electrical signals.",
    "The shortest Morse code sequence is 'E' (.) and the longest is numbers like '0' (-----).",
    "International Morse code was standardized at the International Telegraph Conference in 1865.",
    "The space between letters is equal to 3 dots, while space between words is 7 dots.",
    "Morse code was used extensively in World War II for military communications.",
    "The V for Victory signal (···- ···) was used as a propaganda symbol during WWII.",
    "Morse code is still officially recognized by the International Telecommunication Union.",
    "The Titanic used Morse code to send distress signals after hitting the iceberg.",
    "A skilled Morse code operator can send 20-30 words per minute.",
    "Morse code doesn't use punctuation marks in its original form.",
    "The code for 'HELP' is ···· · ·-·· ·--·.",
    "Morse code was adapted for use with telegraphs in the mid-19th century.",
    "The International Morse Code differs from American Morse Code.",
  ], []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFactIndex((prev) => (prev + 1) % morseFacts.length);
    }, 10000); // Rotate every 10 seconds

    return () => clearInterval(interval);
  }, [morseFacts.length]);

  const randomFact = morseFacts[currentFactIndex];

  const features = useMemo(() => [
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
  ], []);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Continue Learning Hero Section */}
      {currentLessonData && (
        <div className={`p-6 rounded-lg border-2 ${
          darkMode 
            ? 'bg-gradient-to-r from-dark-primary/20 to-dark-surface border-dark-primary' 
            : 'bg-gradient-to-r from-light-primary/20 to-light-surface border-light-primary'
        }`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                Continue Learning
              </h2>
              <p className={`text-lg ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
                Lesson {currentLesson}: {currentLessonData.title}
              </p>
              <p className={`text-sm mt-1 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
                {currentLessonData.description}
              </p>
            </div>
            <Link
              to="/learn"
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                darkMode 
                  ? 'bg-dark-primary text-white hover:bg-dark-primary/80' 
                  : 'bg-light-primary text-white hover:bg-light-primary/80'
              }`}
            >
              <Play size={20} />
              <span>Resume</span>
            </Link>
          </div>
        </div>
      )}

      {/* Progress Dashboard */}
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${
        darkMode ? 'text-dark-text' : 'text-light-text'
      }`}>
        <div className={`p-4 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <div className={`flex items-center space-x-2 mb-2 ${darkMode ? 'text-orange-400' : 'text-orange-600'}`}>
            <Flame size={24} />
            <span className="text-sm font-medium">Streak</span>
          </div>
          <p className="text-2xl font-bold">{streak} days</p>
        </div>
        <div className={`p-4 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <div className={`flex items-center space-x-2 mb-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
            <Award size={24} />
            <span className="text-sm font-medium">Mastered</span>
          </div>
          <p className="text-2xl font-bold">{masteredCharacters.length}</p>
        </div>
        <div className={`p-4 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <div className={`flex items-center space-x-2 mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
            <Clock size={24} />
            <span className="text-sm font-medium">Practice</span>
          </div>
          <p className="text-2xl font-bold">{Math.floor(totalPracticeMinutes)}m</p>
        </div>
        <div className={`p-4 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <div className={`flex items-center space-x-2 mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
            <Target size={24} />
            <span className="text-sm font-medium">Accuracy</span>
          </div>
          <p className="text-2xl font-bold">{accuracy}%</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/listening"
            className={`flex items-center space-x-3 p-4 rounded-lg border transition-all hover:shadow-lg ${
              darkMode 
                ? 'bg-dark-surface border-dark-border hover:border-dark-primary' 
                : 'bg-light-surface border-light-border hover:border-light-primary'
            }`}
          >
            <div className={`p-2 rounded ${darkMode ? 'bg-dark-primary/20 text-dark-primary' : 'bg-light-primary/20 text-light-primary'}`}>
              <Zap size={24} />
            </div>
            <div>
              <p className={`font-medium ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>Quick Practice</p>
              <p className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>Start listening exercise</p>
            </div>
          </Link>
          <Link
            to="/flashcards"
            className={`flex items-center space-x-3 p-4 rounded-lg border transition-all hover:shadow-lg ${
              darkMode 
                ? 'bg-dark-surface border-dark-border hover:border-dark-primary' 
                : 'bg-light-surface border-light-border hover:border-light-primary'
            }`}
          >
            <div className={`p-2 rounded ${darkMode ? 'bg-dark-primary/20 text-dark-primary' : 'bg-light-primary/20 text-light-primary'}`}>
              <Layers size={24} />
            </div>
            <div>
              <p className={`font-medium ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>Flashcards</p>
              <p className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>Review characters</p>
            </div>
          </Link>
          <Link
            to="/encoder"
            className={`flex items-center space-x-3 p-4 rounded-lg border transition-all hover:shadow-lg ${
              darkMode 
                ? 'bg-dark-surface border-dark-border hover:border-dark-primary' 
                : 'bg-light-surface border-light-border hover:border-light-primary'
            }`}
          >
            <div className={`p-2 rounded ${darkMode ? 'bg-dark-primary/20 text-dark-primary' : 'bg-light-primary/20 text-light-primary'}`}>
              <PenTool size={24} />
            </div>
            <div>
              <p className={`font-medium ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>Encoder/Decoder</p>
              <p className={`text-sm ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>Convert text/Morse</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Mini Translator */}
      <div className={`p-6 rounded-lg border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-xl font-semibold ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
            Quick Translator
          </h3>
          <button
            onClick={() => setTranslatorMode(translatorMode === 'text' ? 'morse' : 'text')}
            aria-label="Switch translator mode"
            className={`px-3 py-1 rounded text-sm transition-colors ${
              darkMode 
                ? 'bg-dark-primary text-white hover:bg-dark-primary/80' 
                : 'bg-light-primary text-white hover:bg-light-primary/80'
            }`}
          >
            {translatorMode === 'text' ? 'Text → Morse' : 'Morse → Text'}
          </button>
        </div>
        <div className="space-y-3">
          <input
            type="text"
            value={translatorInput}
            onChange={(e) => setTranslatorInput(e.target.value)}
            aria-label={translatorMode === 'text' ? 'Text to convert to Morse' : 'Morse code to decode'}
            placeholder={translatorMode === 'text' ? 'Type text to convert...' : 'Type Morse code...'}
            className={`w-full p-3 rounded border ${
              darkMode 
                ? 'bg-dark-bg border-dark-border text-dark-text placeholder-dark-textMuted' 
                : 'bg-light-bg border-light-border text-light-text placeholder-light-textMuted'
            }`}
          />
          <div className={`p-3 rounded border ${
            darkMode 
              ? 'bg-dark-bg border-dark-border text-dark-text' 
              : 'bg-light-bg border-light-border text-light-text'
          }`}>
            <p className={`text-sm mb-1 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
              {translatorMode === 'text' ? 'Morse:' : 'Text:'}
            </p>
            <p className="font-mono text-lg">{translatorOutput || '...'}</p>
          </div>
        </div>
      </div>

      {/* Did You Know */}
      <div className={`p-6 rounded-lg border ${
        darkMode 
          ? 'bg-gradient-to-r from-yellow-500/10 to-dark-surface border-yellow-500/30' 
          : 'bg-gradient-to-r from-yellow-500/10 to-light-surface border-yellow-500/30'
      }`}>
        <div className="flex items-start space-x-3">
          <div className={`p-2 rounded ${darkMode ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-500/20 text-yellow-600'}`}>
            <Lightbulb size={24} />
          </div>
          <div>
            <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
              Did You Know?
            </h3>
            <p className={darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}>
              {randomFact}
            </p>
          </div>
        </div>
      </div>

      {/* Original Feature Cards */}
      <div>
        <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Explore Features
        </h3>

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
    </div>
  );
}
