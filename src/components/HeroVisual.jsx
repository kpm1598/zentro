// Custom CSS composition: desktop website mockup + mobile preview +
// WhatsApp enquiry card. Pure markup/CSS — no stock illustration.
export default function HeroVisual() {
  return (
    <div className="hero-visual" role="img" aria-label="Preview of a ZENTRO business website on desktop and mobile, with a WhatsApp booking enquiry">
      <div className="mock-browser">
        <div className="mock-browser-bar" aria-hidden="true">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-url">yourbusiness.in</span>
        </div>
        <div className="mock-site">
          <div className="mock-site-nav" aria-hidden="true">
            <span className="mock-logo">YOUR BRAND</span>
            <span className="mock-nav-links">
              <i />
              <i />
              <i />
            </span>
            <span className="mock-nav-cta">Book now</span>
          </div>
          <p className="mock-eyebrow">Salon · Bengaluru</p>
          <p className="mock-headline">
            Look good.
            <br />
            Feel better.
          </p>
          <p className="mock-sub">Services, prices and appointments — all in one place.</p>
          <div className="mock-actions" aria-hidden="true">
            <span className="mock-btn-solid">Book appointment</span>
            <span className="mock-btn-outline">View services</span>
          </div>
          <div className="mock-service-row" aria-hidden="true">
            <span>
              <strong>Haircut</strong>
              <small>45 min</small>
            </span>
            <span>
              <strong>Facial</strong>
              <small>60 min</small>
            </span>
            <span>
              <strong>Colour</strong>
              <small>90 min</small>
            </span>
          </div>
        </div>
      </div>

      <div className="mock-phone" aria-hidden="true">
        <div className="mock-phone-notch" />
        <p className="mock-phone-brand">YOUR BRAND</p>
        <p className="mock-phone-headline">Book your visit</p>
        <div className="mock-phone-field">
          <small>Service</small>
          <strong>Haircut + Styling</strong>
        </div>
        <div className="mock-phone-field">
          <small>Date &amp; time</small>
          <strong>Saturday · 11:00 AM</strong>
        </div>
        <span className="mock-phone-btn">Confirm on WhatsApp</span>
      </div>

      <div className="mock-whatsapp" aria-hidden="true">
        <div className="mock-whatsapp-head">
          <span className="mock-avatar">C</span>
          <span>
            <strong>New booking request</strong>
            <small>via your website</small>
          </span>
          <span className="mock-whatsapp-badge">WhatsApp</span>
        </div>
        <p className="mock-whatsapp-msg">
          Hello! I would like to book a <strong>Haircut + Styling</strong> on{' '}
          <strong>Saturday at 11:00 AM</strong>. Please confirm.
        </p>
        <p className="mock-whatsapp-meta">Name and number included · No commission</p>
      </div>
    </div>
  );
}
