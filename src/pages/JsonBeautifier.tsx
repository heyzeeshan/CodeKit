import React, { useState } from 'react';
import { Braces, Copy, Download, Upload } from 'lucide-react';

const JsonBeautifier: React.FC = () => {
  const [inputJson, setInputJson] = useState('');
  const [outputJson, setOutputJson] = useState('');
  const [isValid, setIsValid] = useState(true);
  const [error, setError] = useState('');
  const [indentSize, setIndentSize] = useState(2);
  const [copied, setCopied] = useState(false);

  const formatJson = (jsonString: string, spaces: number = 2): void => {
    try {
      const parsed = JSON.parse(jsonString);
      const formatted = JSON.stringify(parsed, null, spaces);
      setOutputJson(formatted);
      setIsValid(true);
      setError('');
    } catch (err) {
      setIsValid(false);
      setError(err instanceof Error ? err.message : 'Invalid JSON format');
      setOutputJson('');
    }
  };

  const minifyJson = (jsonString: string): void => {
    try {
      const parsed = JSON.parse(jsonString);
      const minified = JSON.stringify(parsed);
      setOutputJson(minified);
      setIsValid(true);
      setError('');
    } catch (err) {
      setIsValid(false);
      setError(err instanceof Error ? err.message : 'Invalid JSON format');
      setOutputJson('');
    }
  };

  const handleInputChange = (value: string) => {
    setInputJson(value);
    if (value.trim()) {
      formatJson(value, indentSize);
    } else {
      setOutputJson('');
      setIsValid(true);
      setError('');
    }
  };

  const handleIndentChange = (newIndentSize: number) => {
    setIndentSize(newIndentSize);
    if (inputJson.trim()) {
      formatJson(inputJson, newIndentSize);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(outputJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const downloadJson = () => {
    if (!outputJson) return;
    
    const blob = new Blob([outputJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'formatted.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setInputJson(content);
        formatJson(content, indentSize);
      };
      reader.readAsText(file);
    }
  };

  const clearAll = () => {
    setInputJson('');
    setOutputJson('');
    setIsValid(true);
    setError('');
  };

  const sampleJson = `{
  "name": "John Doe",
  "age": 30,
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "zipCode": "10001"
  },
  "hobbies": ["reading", "swimming", "coding"],
  "isEmployed": true,
  "salary": null
}`;

  const loadSample = () => {
    setInputJson(sampleJson);
    formatJson(sampleJson, indentSize);
  };

  return (
    <div className="json-beautifier-page">
      <div className="page-header">
        <Braces size={28} />
        <h1>JSON Beautifier</h1>
        <p>Format, validate, and minify JSON data with ease</p>
      </div>

      <div className="json-beautifier-container">
        <div className="controls-section">
          <div className="controls-row">
            <div className="indent-control">
              <label htmlFor="indent-size">Indent Size:</label>
              <select
                id="indent-size"
                value={indentSize}
                onChange={(e) => handleIndentChange(Number(e.target.value))}
                className="indent-select"
              >
                <option value={2}>2 spaces</option>
                <option value={4}>4 spaces</option>
                <option value={1}>1 tab</option>
              </select>
            </div>
            
            <div className="action-buttons">
              <button
                onClick={() => inputJson && formatJson(inputJson, indentSize)}
                className="format-button"
                disabled={!inputJson.trim()}
              >
                Format
              </button>
              
              <button
                onClick={() => inputJson && minifyJson(inputJson)}
                className="minify-button"
                disabled={!inputJson.trim()}
              >
                Minify
              </button>
              
              <button onClick={loadSample} className="sample-button">
                Load Sample
              </button>
              
              <button onClick={clearAll} className="clear-button">
                Clear
              </button>
            </div>
            
            <div className="file-controls">
              <label htmlFor="file-upload" className="upload-button">
                <Upload size={16} />
                Upload JSON
              </label>
              <input
                id="file-upload"
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="file-input"
              />
            </div>
          </div>
        </div>

        <div className="json-editors">
          <div className="editor-section">
            <div className="editor-header">
              <h3>Input JSON</h3>
              {!isValid && <span className="error-badge">Invalid JSON</span>}
            </div>
            <textarea
              value={inputJson}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Paste your JSON here..."
              className={`json-textarea ${!isValid ? 'error' : ''}`}
              rows={20}
            />
            {error && <div className="error-message">{error}</div>}
          </div>

          <div className="editor-section">
            <div className="editor-header">
              <h3>Formatted JSON</h3>
              <div className="output-controls">
                <button
                  onClick={copyToClipboard}
                  className={`copy-button ${copied ? 'copied' : ''}`}
                  disabled={!outputJson}
                >
                  <Copy size={16} />
                </button>
                <button
                  onClick={downloadJson}
                  className="download-button"
                  disabled={!outputJson}
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
            <textarea
              value={outputJson}
              readOnly
              placeholder="Formatted JSON will appear here..."
              className="json-textarea output"
              rows={20}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JsonBeautifier;
