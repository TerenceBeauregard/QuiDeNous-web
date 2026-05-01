import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PhoneMockup from '../components/PhoneMockup';
import './Home.css';
import { Gamepad2, Users, Laugh, Rocket } from 'lucide-react';

const Home = () => {
  const [activeScreen, setActiveScreen] = useState('home');

  // Rotate mockup screens to show dynamics
  useEffect(() => {
    const screens = ['home', 'lobby', 'game'];
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % screens.length;
      setActiveScreen(screens[currentIndex]);
    }, 4000); // Change screen every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text-content">
            <div className="hero-badge animate-pulse-glow">
              <span className="badge-dot"></span> Bientôt disponible sur les stores
            </div>
            <h1 className="hero-title">
              Découvrez ce que vos amis pensent <span className="text-gradient">vraiment de vous.</span>
            </h1>
            <p className="hero-subtitle">
              QuiDeNous est le jeu de soirée ultime. Créez une partie, invitez vos amis, et répondez à des questions délirantes en vous classant les uns les autres !
            </p>
            <div className="hero-cta">
              <Link to="/how-to-play" className="btn-primary btn-lg">
                <Gamepad2 size={24} />
                <span>Découvrir le jeu</span>
              </Link>
            </div>
          </div>
          <div className="hero-mockup-wrapper">
            <div className="mockup-bg-glow"></div>
            <PhoneMockup activeScreen={activeScreen} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="section-title">Comment ça marche ?</h2>
            <p className="section-subtitle">Rien de plus simple pour lancer une partie mémorable.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card glass-panel">
              <div className="feature-icon-wrapper">
                <Rocket className="feature-icon" />
              </div>
              <h3>1. Créez un salon</h3>
              <p>L'un d'entre vous crée une partie en un clic et partage le code avec les autres joueurs. Pas de compte, pas de prise de tête !</p>
            </div>
            
            <div className="feature-card glass-panel">
              <div className="feature-icon-wrapper">
                <Users className="feature-icon" />
              </div>
              <h3>2. Rejoignez vos amis</h3>
              <p>Entrez le code de la partie, choisissez votre pseudo et votre avatar préféré parmi une sélection d'emojis.</p>
            </div>
            
            <div className="feature-card glass-panel">
              <div className="feature-icon-wrapper">
                <Laugh className="feature-icon" />
              </div>
              <h3>3. Votez & Rigolez</h3>
              <p>À chaque round, une question improbable apparaît. Classez vos amis du plus au moins susceptible de le faire. Les fous rires sont garantis.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Ready to Play CTA */}
      <section className="cta-section">
        <div className="container text-center">
          <div className="glass-panel cta-box">
            <h2>Prêt pour votre prochaine soirée ?</h2>
            <p>QuiDeNous sera très bientôt disponible sur le Google Play Store.</p>
            <div className="cta-buttons mt-4">
              <div className="btn-outline store-waitlist">
                Google Play - Bientôt
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
