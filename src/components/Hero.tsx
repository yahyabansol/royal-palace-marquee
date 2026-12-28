import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onPlanClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlanClick }) => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-container">
        <img
          src="/images/royal_stage_mirrors.jpg"
          alt="Royal Palace Marquee Abbottabad wedding stage with red flowers"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />
        <div className="hero-pattern-overlay" />
      </div>

      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="hero-badge">
            <span>NAWAN SHEHR TOWN · ABBOTTABAD</span>
          </div>

          <h1 className="hero-title font-serif">
            Royal Palace <br className="hidden md:inline" />
            <span className="text-gold-gradient">Marquee</span>
          </h1>

          <p className="hero-description">
            Weddings and walimas on PCB Cricket Ground Road. See the hall, stage and dining area before you visit.
          </p>

          <div className="hero-cta-group">
            <a href="#spaces" className="btn-primary hero-btn-main">
              <span>View the venue</span>
              <ArrowRight size={18} />
            </a>

            <button onClick={onPlanClick} className="btn-secondary hero-btn-sub">
              <span>Check a date</span>
            </button>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll down to About section">
        <span className="scroll-text">INSIDE THE HALL</span>
        <ChevronDown size={18} className="scroll-icon" />
      </a>
    </section>
  );
};
