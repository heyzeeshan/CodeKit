import React, { useState } from 'react';
import { QrCode } from 'lucide-react';

const QRCodeGenerator: React.FC = () => {
  const [text, setText] = useState('');
  const [qrUrl, setQrUrl] = useState('');

  const generateQR = () => {
    if (text.trim()) {
      // Using a free QR code API
      const encodedText = encodeURIComponent(text);
      setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodedText}`);
    }
  };

  return (
    <div className="qr-generator-page">
      <div className="page-header">
        <QrCode size={28} />
        <h1>QR Code Generator</h1>
        <p>Generate QR codes for text, URLs, and other data</p>
      </div>

      <div className="qr-generator-container">
        <div className="input-section">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text, URL, or data to generate QR code..."
            rows={4}
          />
          <button onClick={generateQR} disabled={!text.trim()}>
            Generate QR Code
          </button>
        </div>

        {qrUrl && (
          <div className="qr-display">
            <img src={qrUrl} alt="Generated QR Code" />
            <a href={qrUrl} download="qrcode.png" className="download-link">
              Download QR Code
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default QRCodeGenerator;
