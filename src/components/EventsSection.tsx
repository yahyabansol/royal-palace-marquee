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
      desc: 'Discuss where the barat will enter and how to keep an aisle clear to the stage.'
    },
    {
      icon: <Heart size={24} className="text-gold-bright" />,
      title: 'Walima Receptions',
      desc: 'Confirm the dinner time and how many tables to reserve for each family.'
    },
    {
      icon: <Users size={24} className="text-gold-bright" />,
      title: 'Family Gatherings',
      desc: 'Ask whether the tables can be grouped by family.'
    },
    {
      icon: <Gift size={24} className="text-gold-bright" />,
      title: 'Birthday Celebrations',
      desc: 'Allow room for a cake table and a spot for photos.'
    },
    {
      icon: <Briefcase size={24} className="text-gold-bright" />,
      title: 'Corporate Events',
      desc: 'Check microphone, seating and screen requirements before confirming a date.'
    },
    {
      icon: <Sparkles size={24} className="text-gold-bright" />,
      title: 'Special Functions',
      desc: 'Share your dholki or engagement plan so the venue can check the floor layout.'
    }
  ];

  return (
    <section id="events" className="events-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">PLANNING NOTES</span>
          <h2 className="section-title">
            What to ask <span className="text-gold-gradient">before booking</span>
          </h2>
          <p className="section-subtitle">
            Choose the questions that fit your event.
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
            <h3 className="cta-banner-title font-serif">Have a date in mind?</h3>
            <p className="cta-banner-text">Include the date, event type and approximate guest count.</p>
          </div>
          <button onClick={onPlanClick} className="btn-primary">
            <span>Prepare enquiry</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
