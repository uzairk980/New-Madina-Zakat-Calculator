import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <span className="hero-badge">Ramadan Kareem 2026</span>
        <h2 className="hero-title">New Madina <span>Jewellers</span></h2>
        <p className="hero-slogan">"We deal in all kinds of gold and silver jewellery"</p>
        <div className="hero-divider">
          <span className="star">✦</span>
        </div>
        <p className="hero-description">
          Calculate your Zakat accurately with our premium gold calculator. 
          Purity based calculations for your peace of mind.
        </p>
      </div>
    </section>
  );
};

export default Hero;