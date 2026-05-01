import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <span className="logo-emoji">🎭</span>
          <span className="logo-text">QuiDeNous</span>
          <p className="footer-description">
            Le jeu ultime pour découvrir ce que vos amis pensent vraiment de vous.
          </p>
        </div>
        
        <div className="footer-links-group">
          <h4>Liens utiles</h4>
          <Link to="/" className="footer-link">Accueil</Link>
          <Link to="/how-to-play" className="footer-link">Comment jouer ?</Link>
        </div>
        
        <div className="footer-links-group">
          <h4>Légal</h4>
          <Link to="/privacy-policy" className="footer-link">Politique de Confidentialité</Link>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} QuiDeNous. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
