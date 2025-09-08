import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <Code2 size={32} />
          <h1>CodeKit</h1>
        </Link>
        <nav className="nav">
          <ThemeToggle />
          <a
            href="https://github.com/your-username/codekit"
            target="_blank"
            rel="noopener noreferrer"
            className="github-link"
          >
            <Github size={20} />
            <span>GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
