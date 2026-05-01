import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import { Gamepad2 } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">
          <span className="logo-emoji">🎭</span>
          <span className="logo-text">QuiDeNous</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Accueil</Link>
          <Link to="/how-to-play" className="nav-link">Comment jouer ?</Link>
          <Link to="/privacy-policy" className="nav-link">Confidentialité</Link>
          <a href="#download" className="btn-primary nav-btn">
            <Gamepad2 size={20} />
            <span>Jouer</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
