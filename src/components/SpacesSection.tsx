import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './SpacesSection.css';

export const SpacesSection: React.FC = () => {
  const spaces = [
    {
      title: 'Spacious Halls',
      subtitle: 'Indoor Marquee Spaces',
      desc: 'Round banquet tables face the stage. Standing air conditioners line the hall.',
      image: '/images/indoor_dining_hall.jpg',
      tag: 'Indoor Hall'
    },
    {
      title: 'Stage & Decorative Setups',
      subtitle: 'Custom Floral & Lighting Options',
      desc: 'Compare the red floral arch and mirrored panels with the white gazebo in the gallery.',
      image: '/images/yellow_stage_dancefloor.jpg',
      tag: 'Stage & Decor'
    },
    {
      title: 'Outdoor Dining & Canopy Area',
      subtitle: 'Covered Buffet Setup',
      desc: 'The buffet sits under a canopy outside the main hall.',
      image: '/images/outdoor_buffet.jpg',
      tag: 'Outdoor Setup'
    },
    {
      title: 'Large On-Site Parking Lot',
      subtitle: 'Abbottabad Venue Compound',
      desc: 'Guests enter from PCB Cricket Ground Road. Ask where to drop off older relatives before parking.',
      image: '/images/exterior_parking.jpg',
      tag: 'Parking Compound'
    }
  ];

  return (
    <section id="spaces" className="spaces-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">VENUE HIGHLIGHTS</span>
          <h2 className="section-title">
            Hall, stage <span className="text-gold-gradient">&amp; dining</span>
          </h2>
          <p className="section-subtitle">
            Follow the route your guests will take from the car park to the hall and buffet.
          </p>
        </div>

        <div className="spaces-grid">
          {spaces.map((space, index) => (
            <div key={index} className="space-card card-luxury">
              <div className="space-image-box">
                <img src={space.image} alt={space.title} className="space-image" />
                
              </div>

              <div className="space-content">
                
                <h3 className="space-title font-serif">{space.title}</h3>
                <p className="space-desc">{space.desc}</p>
                <div className="space-card-footer">
                  <a href="#gallery" className="space-link">
                    <span>View in Gallery</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
