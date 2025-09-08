import React, { useState } from 'react';
import { Key, Copy } from 'lucide-react';

const UUIDGenerator: React.FC = () => {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(1);

  const generateUUID = (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  const handleGenerate = () => {
    const newUuids = Array.from({ length: count }, () => generateUUID());
    setUuids(newUuids);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="uuid-generator-page">
      <div className="page-header">
        <Key size={28} />
        <h1>UUID Generator</h1>
        <p>Generate unique identifiers (UUID v4)</p>
      </div>

      <div className="uuid-generator-container">
        <div className="controls">
          <label>
            Number of UUIDs:
            <input
              type="number"
              min="1"
              max="100"
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value) || 1)}
            />
          </label>
          <button onClick={handleGenerate}>Generate UUIDs</button>
        </div>

        {uuids.length > 0 && (
          <div className="uuid-list">
            {uuids.map((uuid, index) => (
              <div key={index} className="uuid-item">
                <code>{uuid}</code>
                <button onClick={() => copyToClipboard(uuid)}>
                  <Copy size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UUIDGenerator;
