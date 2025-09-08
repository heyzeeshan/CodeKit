import React, { useState } from 'react';
import { FileCode } from 'lucide-react';

const Base64Converter: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const handleConvert = () => {
    try {
      if (mode === 'encode') {
        setOutput(btoa(input));
      } else {
        setOutput(atob(input));
      }
    } catch {
      setOutput('Error: Invalid input for ' + mode);
    }
  };

  return (
    <div className="base64-converter-page">
      <div className="page-header">
        <FileCode size={28} />
        <h1>Base64 Converter</h1>
        <p>Encode and decode Base64 strings</p>
      </div>

      <div className="converter-container">
        <div className="mode-selector">
          <button 
            className={mode === 'encode' ? 'active' : ''}
            onClick={() => setMode('encode')}
          >
            Encode
          </button>
          <button 
            className={mode === 'decode' ? 'active' : ''}
            onClick={() => setMode('decode')}
          >
            Decode
          </button>
        </div>

        <div className="conversion-area">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Enter text to ${mode}...`}
            rows={6}
          />
          <button onClick={handleConvert}>Convert</button>
          <textarea
            value={output}
            readOnly
            placeholder="Output will appear here..."
            rows={6}
          />
        </div>
      </div>
    </div>
  );
};

export default Base64Converter;
