import React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onPlanClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlanClick }) => {
  const photos = [
    ['royal_stage_mirrors','Floral stage'],
    ['indoor_dining_hall','Dining hall'],
    ['yellow_stage_dancefloor','Dance floor'],
    ['outdoor_buffet','Outdoor buffet'],
  ];
  const [photo, setPhoto] = React.useState(0);
  const step = (delta:number) => setPhoto(i=>(i+delta+photos.length)%photos.length);
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-container">
        <img
          src={`/images/${photos[photo][0]}.jpg`} alt={photos[photo][1]} className="hero-bg-image"
        />
        <div className="hero-overlay" />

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
            A wedding stage, a dining hall and room for the whole family on PCB Cricket Ground Road.
          </p>

          <div className="hero-cta-group">
            <a href="#spaces" className="btn-primary hero-btn-main">
              <span>View the venue</span>
              <ArrowRight size={18} />
            </a>

            <button onClick={onPlanClick} className="btn-secondary hero-btn-sub">
              <span>Ask about a date</span>
            </button>
          </div>
        </div>
      </div>

      <div className="tour" role="group" aria-label="Venue photos">
        <button aria-label="Previous photo" onClick={()=>step(-1)}><ChevronLeft/></button>
        <span aria-live="polite">0{photo+1} / 04　{photos[photo][1]}</span>
        <button aria-label="Next photo" onClick={()=>step(1)}><ChevronRight/></button>
      </div>
    </section>
  );
};
