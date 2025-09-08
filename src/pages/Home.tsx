import React from 'react';
import { Link } from 'react-router-dom';
import {
  Palette,
  Hash,
  FileText,
  Braces,
  Clock,
  FileCode,
  Link2,
  QrCode,
  Key,
  Lock,
} from 'lucide-react';

interface Tool {
  path: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

const tools: Tool[] = [
  {
    path: '/color-picker',
    title: 'Color Picker',
    description: 'Pick colors with RGB, HEX, HSL support and color palette generation',
    icon: <Palette size={24} />,
    category: 'Design'
  },
  {
    path: '/hash-converter',
    title: 'Hash Converter',
    description: 'Generate MD5, SHA1, SHA256, and other hash algorithms',
    icon: <Hash size={24} />,
    category: 'Security'
  },
  {
    path: '/text-analyzer',
    title: 'Text Analyzer',
    description: 'Analyze text for word count, character count, reading time, and more',
    icon: <FileText size={24} />,
    category: 'Text'
  },
  {
    path: '/json-beautifier',
    title: 'JSON Beautifier',
    description: 'Format, validate, and minify JSON data with syntax highlighting',
    icon: <Braces size={24} />,
    category: 'Data'
  },
  {
    path: '/timestamp-converter',
    title: 'Timestamp Converter',
    description: 'Convert between Unix timestamps and human-readable dates',
    icon: <Clock size={24} />,
    category: 'Utility'
  },
  {
    path: '/base64-converter',
    title: 'Base64 Converter',
    description: 'Encode and decode Base64 strings with support for files',
    icon: <FileCode size={24} />,
    category: 'Encoding'
  },
  {
    path: '/url-encoder',
    title: 'URL Encoder/Decoder',
    description: 'Encode and decode URLs for safe transmission',
    icon: <Link2 size={24} />,
    category: 'Encoding'
  },
  {
    path: '/qr-generator',
    title: 'QR Code Generator',
    description: 'Generate QR codes for text, URLs, and other data',
    icon: <QrCode size={24} />,
    category: 'Utility'
  },
  {
    path: '/uuid-generator',
    title: 'UUID Generator',
    description: 'Generate various types of UUIDs (v1, v4, etc.)',
    icon: <Key size={24} />,
    category: 'Utility'
  },
  {
    path: '/password-generator',
    title: 'Password Generator',
    description: 'Generate secure passwords with customizable options',
    icon: <Lock size={24} />,
    category: 'Security'
  },
];

const Home: React.FC = () => {
  const categories = Array.from(new Set(tools.map(tool => tool.category)));

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome to CodeKit</h1>
        <p>Your comprehensive collection of developer tools and utilities</p>
      </div>

      <div className="tools-grid">
        {categories.map(category => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category} Tools</h2>
            <div className="tools-category">
              {tools
                .filter(tool => tool.category === category)
                .map(tool => (
                  <Link key={tool.path} to={tool.path} className="tool-card">
                    <div className="tool-icon">{tool.icon}</div>
                    <div className="tool-content">
                      <h3 className="tool-title">{tool.title}</h3>
                      <p className="tool-description">{tool.description}</p>
                    </div>
                  </Link>
                ))
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
