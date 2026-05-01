import React from 'react';
import './PhoneMockup.css';

const PhoneMockup = ({ activeScreen = 'home' }) => {
  return (
    <div className="phone-container animate-float">
      <div className="phone-frame">
        <div className="phone-notch"></div>
        <div className="phone-screen">
          
          {/* Home Screen Mockup */}
          {activeScreen === 'home' && (
            <div className="mockup-content home-mockup">
              <div className="mockup-header text-center mt-8 mb-8">
                <div className="mockup-logo-emoji mb-2">🎭</div>
                <h2 className="mockup-title">QuiDeNous</h2>
                <p className="mockup-subtitle">Qui est le plus... ? À toi de voter !</p>
              </div>

              <div className="mockup-form">
                <label className="mockup-label">Ton pseudo</label>
                <div className="mockup-input">Michou</div>

                <label className="mockup-label mt-4">Ton avatar</label>
                <div className="mockup-avatar-grid">
                  <span>😀</span><span>😎</span><span>🤓</span><span>🥳</span>
                  <span>😈</span><span className="selected">🐱</span><span>🦊</span><span>🐸</span>
                  <span>👻</span><span>🤖</span><span>👽</span><span>🦄</span>
                </div>
              </div>

              <div className="mockup-actions mt-8">
                <div className="mockup-btn primary">🎮 Créer une partie</div>
                <div className="mockup-btn outline">🔗 Rejoindre une partie</div>
              </div>
            </div>
          )}

          {/* Lobby Screen Mockup */}
          {activeScreen === 'lobby' && (
            <div className="mockup-content lobby-mockup">
              <div className="mockup-header text-center mt-4">
                <p className="mockup-label">Salon d'attente</p>
                <div className="mockup-logo-emoji small mb-8">🎮</div>
                
                <p className="mockup-label">Code de la partie</p>
                <div className="mockup-code-box">EE759K 📋</div>
                <p className="mockup-subtitle mt-2">Appuie pour copier</p>
              </div>

              <div className="mockup-players mt-8">
                <p className="mockup-label text-center mb-4">Joueurs (2/10)</p>
                <div className="players-list">
                  <div className="player-avatar host">
                    <span className="host-badge">HOST</span>
                    <div className="avatar-circle">🐱</div>
                    <span className="player-name">Michou</span>
                  </div>
                  <div className="player-avatar">
                    <div className="avatar-circle">😈</div>
                    <span className="player-name">Elsa</span>
                  </div>
                </div>
              </div>

              <div className="mockup-actions mt-8 fixed-bottom">
                <div className="mockup-btn primary">🚀 Lancer la partie</div>
              </div>
            </div>
          )}

          {/* Game Screen Mockup */}
          {activeScreen === 'game' && (
            <div className="mockup-content game-mockup">
              <div className="timer-wrapper mt-4">
                <div className="timer-circle">24</div>
                <span className="timer-label">secondes</span>
              </div>

              <div className="question-card mt-8">
                <span className="round-badge">ROUND 1/10</span>
                <h3 className="question-text pb-4">Qui est le plus susceptible de faire une bêtise en soirée ?</h3>
              </div>

              <p className="mockup-instruction text-center mt-4 mb-4">Classe les joueurs du plus au moins 👇👇</p>

              <div className="ranking-list">
                <div className="ranking-item">
                  <span className="rank-num">1</span>
                  <span className="rank-avatar">🐱</span>
                  <span className="rank-name">Michou (toi)</span>
                  <div className="rank-controls">
                    <span className="control-btn disabled">↑</span>
                    <span className="control-btn align-baseline">↓</span>
                  </div>
                </div>
                <div className="ranking-item">
                  <span className="rank-num">2</span>
                  <span className="rank-avatar">😈</span>
                  <span className="rank-name">Elsa</span>
                  <div className="rank-controls">
                    <span className="control-btn">↑</span>
                    <span className="control-btn disabled">↓</span>
                  </div>
                </div>
              </div>

              <div className="mockup-actions fixed-bottom">
                <div className="mockup-btn primary">✅ Valider mon classement</div>
              </div>
            </div>
          )}

        </div>
      </div>
      
      {/* Decorative Glow */}
      <div className="phone-glow"></div>
    </div>
  );
};

export default PhoneMockup;
