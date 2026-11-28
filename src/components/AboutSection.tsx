import React from 'react';
import { CheckCircle2, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  const highlights = [
    { title: 'Spacious Event Halls', desc: 'Generous hall layouts designed to host grand weddings & family gatherings.' },
    { title: 'Ample Guest Parking', desc: 'Expansive on-site parking lot praised by visitors for smooth arrival & departure.' },
    { title: 'Attentive Staff & Service', desc: 'Helpful and cooperative venue management team to assist during functions.' },
    { title: 'Accessible Location', desc: 'Located on PCB Cricket Ground Road with direct access from Stadium Road.' }
  ];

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
              <div className="about-badge-floating">
                <span className="badge-number font-serif">4.2★</span>
                <span className="badge-text">Google Verified</span>
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="section-eyebrow">ABOUT ROYAL PALACE</span>
            <h2 className="section-title">
              A Place Made for <br />
              <span className="text-gold-gradient">Moments That Matter</span>
            </h2>

            <div className="gold-divider-start" />

            <p className="about-text">
              Located in Nawan Shehr Town, Abbottabad, <strong>Royal Palace Marquee (رائل پیلس ہال)</strong> has established itself as a well-known destination for weddings, walima receptions, and major family celebrations.
            </p>

            <p className="about-text">
              Set along PCB Cricket Ground Road with convenient access from Stadium Road, the venue offers spacious marquee halls, versatile decor options, and dedicated catering areas. Visitors consistently highlight our accommodating staff and generous parking capacity as key features that make hosting events smooth and comfortable.
            </p>

            <div className="about-highlights-grid">
              {highlights.map((item, index) => (
                <div key={index} className="about-highlight-item">
                  <CheckCircle2 size={18} className="text-gold-bright flex-shrink-0" />
                  <div>
                    <h4 className="highlight-title font-serif">{item.title}</h4>
                    <p className="highlight-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-footer-note">
              <ShieldCheck size={16} className="text-gold-antique" />
              <span>Verified local event venue on PCB Cricket Ground Rd, Abbottabad.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
