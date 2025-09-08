import React, { useState } from 'react';
import { Link2 } from 'lucide-react';

const URLEncoder: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const handleConvert = () => {
    try {
      if (mode === 'encode') {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input));
      }
    } catch {
      setOutput('Error: Invalid input for ' + mode);
    }
  };

  return (
    <div className="url-encoder-page">
      <div className="page-header">
        <Link2 size={28} />
        <h1>URL Encoder/Decoder</h1>
        <p>Encode and decode URLs for safe transmission</p>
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
            placeholder={`Enter URL to ${mode}...`}
            rows={4}
          />
          <button onClick={handleConvert}>Convert</button>
          <textarea
            value={output}
            readOnly
            placeholder="Output will appear here..."
            rows={4}
          />
        </div>
      </div>
    </div>
  );
};

export default URLEncoder;
