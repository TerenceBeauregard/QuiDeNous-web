import React, { useEffect } from 'react';
import './HowToPlay.css';
import { Rocket, Users, Laugh, CheckCircle2, Trophy, Smartphone } from 'lucide-react';
import PhoneMockup from '../components/PhoneMockup';

const HowToPlay = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="how-to-play-page container">
      <div className="page-header text-center">
        <h1 className="hero-title">Comment jouer à <span className="text-gradient">QuiDeNous ?</span></h1>
        <p className="hero-subtitle">Le guide complet pour pimenter vos soirées entre amis.</p>
      </div>

      <section className="guide-section">
        <div className="guide-step glass-panel">
          <div className="step-number">01</div>
          <div className="step-content">
            <div className="icon-title">
              <Rocket className="step-icon" />
              <h2>Lancer la partie</h2>
            </div>
            <p>
              Téléchargez l'application sur le store (bientôt disponible) et ouvrez-la.
              L'un des joueurs appuie sur <strong>"Créer une partie"</strong>.
              Un code unique à 6 caractères s'affiche alors à l'écran. 
              Partagez ce code avec tous vos amis présents !
            </p>
          </div>
          <div className="step-visual">
             <div className="mini-mockup"><PhoneMockup activeScreen="home" /></div>
          </div>
        </div>

        <div className="guide-step glass-panel reversed">
          <div className="step-number">02</div>
          <div className="step-content">
            <div className="icon-title">
              <Users className="step-icon" />
              <h2>Rejoindre le salon</h2>
            </div>
            <p>
              Tes amis appuient sur <strong>"Rejoindre une partie"</strong> et entrent le code partagé.
              Chacun choisit ensuite un pseudo et un avatar parmi une liste d'emojis super cool.
              Une fois que tout le monde est dans le salon d'attente, l'hôte lance la partie !
            </p>
          </div>
          <div className="step-visual">
            <div className="mini-mockup"><PhoneMockup activeScreen="lobby" /></div>
          </div>
        </div>

        <div className="guide-step glass-panel">
          <div className="step-number">03</div>
          <div className="step-content">
            <div className="icon-title">
              <Smartphone className="step-icon" />
              <h2>Le déroulement des rounds</h2>
            </div>
            <p>
              Chaque partie se compose de <strong>10 rounds</strong>. À chaque round, une question s'affiche sur tous les téléphones (ex: "Qui est le plus susceptible de partir vivre au bout du monde sur un coup de tête ?").
            </p>
            <p>
              Chaque joueur doit alors <strong>classer tous les participants</strong> du salon du plus susceptible au moins susceptible de correspondre à la question.
            </p>
          </div>
          <div className="step-visual">
            <div className="mini-mockup"><PhoneMockup activeScreen="game" /></div>
          </div>
        </div>

        <div className="guide-step glass-panel reversed">
          <div className="step-number">04</div>
          <div className="step-content">
            <div className="icon-title">
              <Trophy className="step-icon" />
              <h2>Scores et victoire</h2>
            </div>
            <p>
              Plus ton classement est proche de la tendance générale du groupe, plus tu marques de points ! 
              À la fin des 10 rounds, le classement final est révélé. Qui s'en sortira comme le meilleur psychologue de la bande ?
            </p>
            <div className="tips-box">
               <CheckCircle2 size={18} className="tip-icon" />
               <span>Conseil : Soyez honnêtes, c'est là que les meilleures discussions commencent !</span>
            </div>
          </div>
          <div className="step-visual">
             <div className="victory-icon animate-float">🏆</div>
          </div>
        </div>
      </section>

      <div className="cta-bottom text-center mb-8">
        <a href="/" className="btn-primary">Retour à l'accueil</a>
      </div>
    </div>
  );
};

export default HowToPlay;
