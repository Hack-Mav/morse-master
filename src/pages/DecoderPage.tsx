import { useState } from 'react';
import { decodeFromMorse, validateDecodable, isValidMorse } from '../utils/decoder';
import { useSettingsStore } from '../stores/settingsStore';
import { Copy, Check, AlertCircle } from 'lucide-react';

export function DecoderPage() {
  const { darkMode } = useSettingsStore();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput(decodeFromMorse(value));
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

  const invalidCodes = validateDecodable(input);
  const hasInvalidChars = !isValidMorse(input);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Morse to Text Decoder</h1>

      <div className="space-y-6">
        <div>
          <label htmlFor="decoder-input" className="block text-sm font-medium mb-2">Enter Morse Code</label>
          <textarea
            id="decoder-input"
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Enter Morse code (use . for dot, - for dash, space between letters, / between words)"
            className={`w-full h-40 p-4 rounded-lg border resize-none font-mono ${
              darkMode
                ? 'bg-dark-surface border-dark-border text-dark-text placeholder-dark-textMuted'
                : 'bg-light-surface border-light-border text-light-text placeholder-light-textMuted'
            }`}
          />
          {hasInvalidChars && (
            <div className={`mt-2 flex items-center space-x-2 text-sm ${
              darkMode ? 'text-dark-warning' : 'text-light-warning'
            }`}>
              <AlertCircle size={16} />
              <span>Use only . - space and / characters</span>
            </div>
          )}
          {invalidCodes.length > 0 && !hasInvalidChars && (
            <div className={`mt-2 flex items-center space-x-2 text-sm ${
              darkMode ? 'text-dark-warning' : 'text-light-warning'
            }`}>
              <AlertCircle size={16} />
              <span>Invalid Morse patterns: {invalidCodes.join(', ')}</span>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="decoder-output" className="block text-sm font-medium mb-2">Decoded Text</label>
          <div className="relative">
            <textarea
              id="decoder-output"
              value={output}
              readOnly
              className={`w-full h-40 p-4 rounded-lg border resize-none ${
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
              aria-label="Copy decoded text to clipboard"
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
            <li>Enter Morse code using . (dot) and - (dash)</li>
            <li>Use space between letters, / between words</li>
            <li>Text appears automatically</li>
            <li>Invalid patterns shown as [?]</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
