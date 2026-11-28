import React from 'react';
import { Heart, Crown, Users, Gift, Briefcase, Sparkles, ArrowRight } from 'lucide-react';
import './EventsSection.css';

interface EventsSectionProps {
  onPlanClick: () => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onPlanClick }) => {
  const occasions = [
    {
      icon: <Crown size={24} className="text-gold-bright" />,
      title: 'Weddings (Barat)',
      desc: 'Ideal venue for grand wedding ceremonies with floral stage setups, bride & groom seating, and guest banqueting.'
    },
    {
      icon: <Heart size={24} className="text-gold-bright" />,
      title: 'Walima Receptions',
      desc: 'Spacious marquee halls and dedicated dining arrangements tailored for traditional Walima celebrations.'
    },
    {
      icon: <Users size={24} className="text-gold-bright" />,
      title: 'Family Gatherings',
      desc: 'Welcoming space to bring extended family, relatives, and guests together in a comfortable environment.'
    },
    {
      icon: <Gift size={24} className="text-gold-bright" />,
      title: 'Birthday Celebrations',
      desc: 'A adaptable venue setting for hosting festive family milestone birthdays and anniversaries.'
    },
    {
      icon: <Briefcase size={24} className="text-gold-bright" />,
      title: 'Corporate Events',
      desc: 'Suitable hall layouts for institutional meetings, annual dinners, seminars, and organizational functions.'
    },
    {
      icon: <Sparkles size={24} className="text-gold-bright" />,
      title: 'Special Functions',
      desc: 'Versatile space for engagement events, dholki ceremonies, and custom family occasions.'
    }
  ];

  return (
    <section id="events" className="events-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">CELEBRATE WITH US</span>
          <h2 className="section-title">
            Celebrate Every <span className="text-gold-gradient">Important Occasion</span>
          </h2>
          <p className="section-subtitle">
            Royal Palace Marquee provides a distinguished backdrop for a wide spectrum of traditional ceremonies and functions.
          </p>
        </div>

        <div className="events-grid">
          {occasions.map((item, index) => (
            <div key={index} className="event-card card-luxury">
              <div className="event-icon-box">
                {item.icon}
              </div>
              <h3 className="event-title font-serif">{item.title}</h3>
              <p className="event-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="events-cta-banner">
          <div className="cta-banner-content">
            <h3 className="cta-banner-title font-serif">Planning a Special Function in Abbottabad?</h3>
            <p className="cta-banner-text">Contact our management team to inquire about date availability and venue arrangements.</p>
          </div>
          <button onClick={onPlanClick} className="btn-primary">
            <span>Inquire Now</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
