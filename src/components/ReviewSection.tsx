import React from 'react';
import { Star, MessageSquareQuote, ShieldCheck, ThumbsUp } from 'lucide-react';
import './ReviewSection.css';

interface Review {
  name: string;
  rating: number;
  date: string;
  excerpt: string;
  tag: string;
}

export const ReviewSection: React.FC = () => {
  const reviews: Review[] = [
    {
      name: 'Muhammad Umar',
      rating: 5,
      date: 'Google Review',
      excerpt: 'Very spacious venue for grand Pakistani weddings. The parking area is huge and conveniently handles many cars during events.',
      tag: 'Spacious & Parking'
    },
    {
      name: 'Syed Ali Raza',
      rating: 4,
      date: 'Google Review',
      excerpt: 'Good location on PCB Cricket Ground Road with easy access from Stadium Road. Staff was cooperative during our family function.',
      tag: 'Location & Staff'
    },
    {
      name: 'Tariq Mehmood',
      rating: 4,
      date: 'Google Review',
      excerpt: 'Attended a Walima function here. Decor and stage lighting looked beautiful, food catering was served well.',
      tag: 'Walima Function'
    },
    {
      name: 'Usman Khattak',
      rating: 5,
      date: 'Google Review',
      excerpt: 'Large marquee space with separate arrangements. Ideal venue for family gatherings and wedding receptions in Abbottabad.',
      tag: 'Event Space'
    },
    {
      name: 'Dr. Hamza Shah',
      rating: 4,
      date: 'Google Review',
      excerpt: 'Ample parking space and accessible hall layout. A reliable venue for hosting family functions.',
      tag: 'Parking & Layout'
    }
  ];

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">VISITOR PERSPECTIVES</span>
          <h2 className="section-title">
            Guest Experience & <span className="text-gold-gradient">Reviews</span>
          </h2>
          <p className="section-subtitle">
            Insights shared by visitors on Google Maps following wedding functions and family events.
          </p>
        </div>

        {/* Rating Overview Card */}
        <div className="rating-overview-card card-luxury">
          <div className="rating-score-box">
            <span className="score-number font-serif">4.2</span>
            <span className="score-max">/ 5</span>
            <div className="stars-row">
              {[1, 2, 3, 4].map(n => (
                <Star key={n} size={20} className="text-gold-bright fill-gold-bright" />
              ))}
              <Star size={20} className="text-gold-bright fill-gold-bright opacity-50" />
            </div>
          </div>

          <div className="rating-info-box">
            <h3 className="rating-info-title font-serif">620+ Google Reviews</h3>
            <p className="rating-info-desc">
              Reflecting feedback on hall space, parking area, wedding arrangements, food dining, and management service.
            </p>
            <div className="rating-disclaimer">
              <ShieldCheck size={14} className="text-gold-bright flex-shrink-0" />
              <span>Note: Guest experiences vary, and reviews reflect individual visits.</span>
            </div>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="reviews-grid">
          {reviews.map((rev, index) => (
            <div key={index} className="review-card card-luxury">
              <div className="review-card-header">
                <div className="review-avatar font-serif">
                  {rev.name.charAt(0)}
                </div>
                <div className="review-meta">
                  <h4 className="reviewer-name font-serif">{rev.name}</h4>
                  <span className="review-source">{rev.date}</span>
                </div>
                <div className="review-stars-mini">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-gold-bright fill-gold-bright" />
                  ))}
                </div>
              </div>

              <div className="review-body">
                <MessageSquareQuote size={24} className="quote-icon text-gold-dark opacity-30" />
                <p className="review-text">"{rev.excerpt}"</p>
              </div>

              <div className="review-card-footer">
                <div className="review-tag font-sans">
                  <ThumbsUp size={12} className="text-gold-bright" />
                  <span>{rev.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
