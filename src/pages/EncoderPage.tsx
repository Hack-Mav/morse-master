import { useState } from 'react';
import { encodeToMorse, validateEncodable } from '../utils/encoder';
import { useSettingsStore } from '../stores/settingsStore';
import { Copy, Check, AlertCircle } from 'lucide-react';
import { CustomTooltip } from '../components/Tooltip';

export function EncoderPage() {
  const { darkMode } = useSettingsStore();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput(encodeToMorse(value));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const unsupportedChars = validateEncodable(input);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Text to Morse Encoder</h1>

      <div className="space-y-6">
        <div>
          <label htmlFor="encoder-input" className="block text-sm font-medium mb-2">Enter Text</label>
          <textarea
            id="encoder-input"
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Type your text here..."
            className={`w-full h-40 p-4 rounded-lg border resize-none ${
              darkMode
                ? 'bg-dark-surface border-dark-border text-dark-text placeholder-dark-textMuted'
                : 'bg-light-surface border-light-border text-light-text placeholder-light-textMuted'
            }`}
          />
          {unsupportedChars.length > 0 && (
            <div className={`mt-2 flex items-center space-x-2 text-sm ${
              darkMode ? 'text-dark-warning' : 'text-light-warning'
            }`}>
              <CustomTooltip content="These characters cannot be converted to Morse code" side="top">
                <span tabIndex={0} aria-label="Unsupported characters warning" role="img" className="inline-flex">
                  <AlertCircle size={16} />
                </span>
              </CustomTooltip>
              <span>Unsupported characters: {unsupportedChars.join(', ')}</span>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="encoder-output" className="block text-sm font-medium mb-2">Morse Code</label>
          <div className="relative">
            <textarea
              id="encoder-output"
              value={output}
              readOnly
              className={`w-full h-40 p-4 rounded-lg border resize-none font-mono ${
                darkMode
                  ? 'bg-dark-surface border-dark-border text-dark-text'
                  : 'bg-light-surface border-light-border text-light-text'
              }`}
            />
            <button
              onClick={handleCopy}
              disabled={!output}
              className={`absolute top-2 right-2 p-2 rounded-md transition-colors ${
                darkMode
                  ? 'bg-dark-primary text-white hover:bg-dark-primary/80 disabled:opacity-50'
                  : 'bg-light-primary text-white hover:bg-light-primary/80 disabled:opacity-50'
              }`}
              aria-label="Copy Morse code to clipboard"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>
        </div>

        <div className={`p-4 rounded-lg border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
        }`}>
          <h3 className="font-semibold mb-2">How it works</h3>
          <ul className={`list-disc list-inside space-y-1 ${darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'}`}>
            <li>Type your text in the input field</li>
            <li>Morse code appears automatically</li>
            <li>Spaces between letters, / between words</li>
            <li>Unsupported characters shown as [?]</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
