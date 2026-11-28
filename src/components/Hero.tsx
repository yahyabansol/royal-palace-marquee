import React from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onPlanClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlanClick }) => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-container">
        <img
          src="/images/exterior_parking.jpg"
          alt="Royal Palace Marquee Abbottabad Exterior & Parking"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />
        <div className="hero-pattern-overlay" />
      </div>

      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="hero-badge">
            <Sparkles size={14} className="text-gold-bright" />
            <span>ROYAL PALACE MARQUEE • ABBOTTABAD</span>
            <Sparkles size={14} className="text-gold-bright" />
          </div>

          <h1 className="hero-title font-serif">
            Where Every Celebration <br className="hidden md:inline" />
            <span className="text-gold-gradient">Becomes a Royal Memory</span>
          </h1>

          <p className="hero-description">
            A distinguished destination for weddings, celebrations and memorable gatherings in Abbottabad.
          </p>

          <div className="hero-cta-group">
            <a href="#spaces" className="btn-primary hero-btn-main">
              <span>Explore Royal Palace</span>
              <ArrowRight size={18} />
            </a>

            <button onClick={onPlanClick} className="btn-secondary hero-btn-sub">
              <span>Plan Your Event</span>
            </button>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll down to About section">
        <span className="scroll-text">DISCOVER MORE</span>
        <ChevronDown size={18} className="scroll-icon" />
      </a>
    </section>
  );
};
