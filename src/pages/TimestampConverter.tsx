import React, { useState } from 'react';
import { Clock, Copy } from 'lucide-react';

const TimestampConverter: React.FC = () => {
  const [timestamp, setTimestamp] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [currentTime] = useState(new Date());

  const convertTimestampToDate = (ts: string) => {
    try {
      const num = parseInt(ts);
      if (isNaN(num)) return '';
      
      // Handle both seconds and milliseconds
      const date = num.toString().length <= 10 
        ? new Date(num * 1000) 
        : new Date(num);
      
      return date.toISOString();
    } catch {
      return '';
    }
  };

  const convertDateToTimestamp = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return Math.floor(date.getTime() / 1000).toString();
    } catch {
      return '';
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const currentTimestamp = Math.floor(currentTime.getTime() / 1000);

  return (
    <div className="timestamp-converter-page">
      <div className="page-header">
        <Clock size={28} />
        <h1>Timestamp Converter</h1>
        <p>Convert between Unix timestamps and human-readable dates</p>
      </div>

      <div className="timestamp-converter-container">
        <div className="current-time-section">
          <h3>Current Time</h3>
          <div className="current-time-display">
            <div className="time-item">
              <label>Unix Timestamp:</label>
              <div className="time-value">
                <code>{currentTimestamp}</code>
                <button onClick={() => copyToClipboard(currentTimestamp.toString())}>
                  <Copy size={16} />
                </button>
              </div>
            </div>
            <div className="time-item">
              <label>ISO Date:</label>
              <div className="time-value">
                <code>{currentTime.toISOString()}</code>
                <button onClick={() => copyToClipboard(currentTime.toISOString())}>
                  <Copy size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="converter-section">
          <div className="converter-group">
            <h3>Timestamp to Date</h3>
            <div className="input-group">
              <input
                type="text"
                value={timestamp}
                onChange={(e) => setTimestamp(e.target.value)}
                placeholder="Enter Unix timestamp..."
                className="converter-input"
              />
              <div className="output-display">
                <label>Converted Date:</label>
                <code>{convertTimestampToDate(timestamp) || 'Enter valid timestamp'}</code>
              </div>
            </div>
          </div>

          <div className="converter-group">
            <h3>Date to Timestamp</h3>
            <div className="input-group">
              <input
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="converter-input"
              />
              <div className="output-display">
                <label>Converted Timestamp:</label>
                <code>{convertDateToTimestamp(dateTime) || 'Select a date'}</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimestampConverter;
