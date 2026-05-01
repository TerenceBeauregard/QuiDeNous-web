import React, { useEffect } from 'react';
import './PrivacyPolicy.css';
import { ShieldCheck } from 'lucide-react';

const PrivacyPolicy = () => {
  // Scroll to top when loading the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="privacy-page container">
      <div className="privacy-header text-center">
        <div className="icon-wrapper mb-4 animate-float">
          <ShieldCheck size={48} color="#8b5cf6" />
        </div>
        <h1 className="hero-title">Politique de Confidentialité</h1>
        <p className="hero-subtitle">Mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
      </div>

      <div className="privacy-content glass-panel">
        <section className="privacy-section">
          <h2>1. Introduction</h2>
          <p>
            Bienvenue sur <strong>QuiDeNous</strong>. La protection de votre vie privée est notre priorité absolue. 
            Cette politique explique comment notre application gère les informations lorsque vous jouez.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. Collecte des données personnelles</h2>
          <p>
            <strong>Nous ne collectons aucune donnée personnelle.</strong> 
          </p>
          <p>
            L'application QuiDeNous a été conçue pour être jouée instantanément :
          </p>
          <ul>
            <li>Aucune création de compte n'est requise.</li>
            <li>Aucune adresse email, numéro de téléphone, ou information d'identité n'est demandée.</li>
            <li>L'application n'accède pas à vos contacts, ni à votre localisation, ni à vos photos.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>3. Pseudos et Avatars Temporaires</h2>
          <p>
            Pour participer à une partie, les joueurs choisissent un pseudo (nom) et un avatar (emoji). 
            Ces informations sont purement cosmétiques et temporaires. Elles sont uniquement utilisées 
            pour vous identifier au sein du salon de jeu actif avec vos amis.
          </p>
          <p>
            Une fois la partie terminée, ces données en temps réel ne sont associées à aucun historique persistant sur nos serveurs de base de données.
          </p>
        </section>

        <section className="privacy-section">
          <h2>4. Services Tiers</h2>
          <p>
            Nous utilisons les services de base de données en temps réel (Supabase) pour synchroniser 
            l'état de la partie entre les joueurs d'un même salon (les questions, les votes et les scores). 
            Ces échanges de données techniques ne permettent en aucun cas de vous identifier personnellement.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Contact</h2>
          <p>
            Si vous avez des questions concernant cette politique de confidentialité, n'hésitez pas 
            à nous contacter à l'adresse suivante : <strong>beauregardterence@proton.me</strong> ou via la plateforme sur laquelle vous avez téléchargé le jeu (Google Play Store).
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
