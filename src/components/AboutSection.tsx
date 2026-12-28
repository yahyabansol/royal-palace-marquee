import React from 'react';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-image-card">
              <img
                src="/images/royal_stage_mirrors.jpg"
                alt="Royal Palace Marquee Stage Setup with Red Floral Arch"
                className="about-image"
              />
              <div className="about-image-border" />
              
            </div>
          </div>

          <div className="about-content">
            <span className="section-eyebrow">NAWAN SHEHR TOWN</span>
            <h2 className="section-title">Inside <span className="text-gold-gradient">Royal Palace</span></h2>
            <p className="about-text">The stage faces the banquet tables. Outside, a covered buffet area keeps the dinner queue out of the hall.</p>
            <p className="about-text">Planning a barat or walima? Bring your guest count and a photo of the stage you like. Ask the venue which seating plan fits your party and what the décor quote includes.</p>
            <a href="#gallery" className="btn-primary">See stage photos</a>
          </div>
        </div>
      </div>
    </section>
  );
};
