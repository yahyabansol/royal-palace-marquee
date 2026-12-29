import React, { useState } from 'react';
import { X, Phone, MessageCircle, Navigation, Send, Calendar, Users, CheckCircle2 } from 'lucide-react';
import './ContactModal.css';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: 'Wedding / Barat',
    date: '',
    message: ''
  });

  const ref = React.useRef<HTMLDialogElement>(null);
  React.useLayoutEffect(()=>{
    const dialog=ref.current;
    if(!dialog || !isOpen) return;
    const opener=document.activeElement;
    dialog.showModal();
    return ()=>{dialog.close(); if(opener instanceof HTMLElement) opener.focus({preventScroll:true});};
  },[isOpen]);
  React.useEffect(()=>{
    if(isOpen && submitted) ref.current?.querySelector<HTMLElement>('.success-title')?.focus();
  },[submitted,isOpen]);
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(new Date());
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const phoneNum = "+92 313 5620120";
  const directionsUrl = "https://www.google.com/maps/search/?api=1&query=Royal+Palace+Marquee+Abbottabad+PCB+Cricket+Ground+Rd";
  const whatsappUrl = `https://wa.me/923135620120?text=${encodeURIComponent(
    `Assalamu Alaikum, could you check availability at Royal Palace Marquee?\nName: ${formData.name || 'Visitor'}\nPhone: ${formData.phone}\nEvent: ${formData.eventType}\nDate: ${formData.date || 'TBD'}\nMessage: ${formData.message}`
  )}`;

  return (
    <dialog ref={ref} aria-label="Event enquiry" onCancel={()=>{setSubmitted(false);onClose()}} className="modal-backdrop" onClick={() => { setSubmitted(false); onClose(); }}>
      <div className="contact-modal-card card-luxury" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={() => { setSubmitted(false); onClose(); }} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="modal-header">
          <div className="modal-badge">
            <span>EVENT ENQUIRY</span>
          </div>
          <h2 className="modal-title font-serif">{submitted ? 'Review your enquiry' : 'Ask about a date'}</h2>
          <p className="modal-subtitle">
            {submitted ? 'Check your details before opening WhatsApp.' : 'Prepare a WhatsApp enquiry. A date is optional.'}
          </p>
        </div>

        {submitted ? (
          <div className="modal-success-box">
            <CheckCircle2 size={54} className="text-gold-bright" />
            <h3 tabIndex={-1} className="success-title font-serif">Your draft is ready</h3>
            <p className="success-text">
              Nothing has been sent. Open WhatsApp to review and send the message. The venue will confirm the date.
            </p>
            <p style={{overflowWrap:"anywhere"}}>{formData.name} · {formData.phone}<br/>{formData.message}</p>
            <p>{formData.eventType} · {formData.date || "Date undecided"}</p>
            <button type="button" className="btn-secondary" onClick={() => setSubmitted(false)}>Edit details</button>
            <div className="success-actions">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                <MessageCircle size={18} />
                <span>Open WhatsApp</span>
              </a>
              <a href="tel:+923135620120" className="btn-secondary w-full">
                <Phone size={18} />
                <span>Call +92 313 5620120</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            <div className="quick-actions-bar">
              <a href="tel:+923135620120" className="quick-action-btn">
                <Phone size={18} />
                <span>Call Now</span>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="quick-action-btn whatsapp">
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </a>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="quick-action-btn">
                <Navigation size={18} />
                <span>Directions</span>
              </a>
            </div>

            <div className="form-divider">
              <span>Or prepare a message about your event</span>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="event-1">Your Name</label>
                <input id="event-1"
                  type="text"
                  required
                  placeholder="e.g. Mr. Khan"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="event-2">Phone / WhatsApp Number</label>
                <input id="event-2"
                  type="tel"
                  required
                  placeholder="e.g. 0300 1234567"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="event-3">Event Type</label>
                <select id="event-3"
                  value={formData.eventType}
                  onChange={e => setFormData({ ...formData, eventType: e.target.value })}
                  className="form-input"
                >
                  <option value="Wedding / Barat">Wedding (Barat)</option>
                  <option value="Walima Reception">Walima Reception</option>
                  <option value="Family Gathering">Family Gathering</option>
                  <option value="Birthday Party">Birthday Celebration</option>
                  <option value="Corporate Event">Corporate / Institutional Event</option>
                  <option value="Other Function">Special Function</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="event-4">Tentative Event Date</label>
                <input id="event-4"
                  type="date" min={today}
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="event-5">Guest count and any special requests</label>
              <textarea id="event-5"
                rows={3}
                placeholder="Mention any specific timing or setup preferences..."
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                className="form-input"
              />
            </div>

            <button type="submit" className="btn-primary w-full btn-submit">
              <Send size={18} />
              <span>Review enquiry</span>
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
};
