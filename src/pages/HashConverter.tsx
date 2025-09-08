import React, { useState } from 'react';
import { Hash, Copy } from 'lucide-react';
import CryptoJS from 'crypto-js';

interface HashResult {
  algorithm: string;
  hash: string;
}

const HashConverter: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const algorithms = [
    { name: 'MD5', key: 'md5' },
    { name: 'SHA1', key: 'sha1' },
    { name: 'SHA256', key: 'sha256' },
    { name: 'SHA512', key: 'sha512' },
    { name: 'SHA3', key: 'sha3' },
  ];

  const generateHash = (text: string, algorithm: string): string => {
    if (!text) return '';
    
    switch (algorithm) {
      case 'md5':
        return CryptoJS.MD5(text).toString();
      case 'sha1':
        return CryptoJS.SHA1(text).toString();
      case 'sha256':
        return CryptoJS.SHA256(text).toString();
      case 'sha512':
        return CryptoJS.SHA512(text).toString();
      case 'sha3':
        return CryptoJS.SHA3(text).toString();
      default:
        return '';
    }
  };

  const hashResults: HashResult[] = algorithms.map(algo => ({
    algorithm: algo.name,
    hash: generateHash(inputText, algo.key),
  }));

  const copyToClipboard = async (text: string, algorithm: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedHash(algorithm);
      setTimeout(() => setCopiedHash(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="hash-converter-page">
      <div className="page-header">
        <Hash size={28} />
        <h1>Hash Converter</h1>
        <p>Generate various hash algorithms from your input text</p>
      </div>

      <div className="hash-converter-container">
        <div className="input-section">
          <label htmlFor="input-text">Input Text</label>
          <textarea
            id="input-text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text to hash..."
            className="hash-input"
            rows={4}
          />
        </div>

        <div className="results-section">
          <h3>Hash Results</h3>
          <div className="hash-results">
            {hashResults.map((result) => (
              <div key={result.algorithm} className="hash-result">
                <div className="hash-header">
                  <label>{result.algorithm}</label>
                  <button
                    onClick={() => copyToClipboard(result.hash, result.algorithm)}
                    className={`copy-button ${copiedHash === result.algorithm ? 'copied' : ''}`}
                    disabled={!result.hash}
                  >
                    <Copy size={16} />
                  </button>
                </div>
                <div className={`hash-output ${!result.hash ? 'placeholder' : ''}`}>
                  <code>{result.hash || 'Enter text to generate hash'}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HashConverter;
