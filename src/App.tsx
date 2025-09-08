import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import ColorPicker from './pages/ColorPicker';
import HashConverter from './pages/HashConverter';
import TextAnalyzer from './pages/TextAnalyzer';
import JsonBeautifier from './pages/JsonBeautifier';
import TimestampConverter from './pages/TimestampConverter';
import Base64Converter from './pages/Base64Converter';
import URLEncoder from './pages/URLEncoder';
import QRCodeGenerator from './pages/QRCodeGenerator';
import UUIDGenerator from './pages/UUIDGenerator';
import PasswordGenerator from './pages/PasswordGenerator';
import './App.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          <Header />
          <div className="app-container">
            <Sidebar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/color-picker" element={<ColorPicker />} />
                <Route path="/hash-converter" element={<HashConverter />} />
                <Route path="/text-analyzer" element={<TextAnalyzer />} />
                <Route path="/json-beautifier" element={<JsonBeautifier />} />
                <Route path="/timestamp-converter" element={<TimestampConverter />} />
                <Route path="/base64-converter" element={<Base64Converter />} />
                <Route path="/url-encoder" element={<URLEncoder />} />
                <Route path="/qr-generator" element={<QRCodeGenerator />} />
                <Route path="/uuid-generator" element={<UUIDGenerator />} />
                <Route path="/password-generator" element={<PasswordGenerator />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
