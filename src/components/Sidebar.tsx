import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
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

interface MenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const menuItems: MenuItem[] = [
  { path: '/', label: 'Home', icon: <Home size={18} /> },
  { path: '/color-picker', label: 'Color Picker', icon: <Palette size={18} /> },
  { path: '/hash-converter', label: 'Hash Converter', icon: <Hash size={18} /> },
  { path: '/text-analyzer', label: 'Text Analyzer', icon: <FileText size={18} /> },
  { path: '/json-beautifier', label: 'JSON Beautifier', icon: <Braces size={18} /> },
  { path: '/timestamp-converter', label: 'Timestamp Converter', icon: <Clock size={18} /> },
  { path: '/base64-converter', label: 'Base64 Converter', icon: <FileCode size={18} /> },
  { path: '/url-encoder', label: 'URL Encoder/Decoder', icon: <Link2 size={18} /> },
  { path: '/qr-generator', label: 'QR Code Generator', icon: <QrCode size={18} /> },
  { path: '/uuid-generator', label: 'UUID Generator', icon: <Key size={18} /> },
  { path: '/password-generator', label: 'Password Generator', icon: <Lock size={18} /> },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
