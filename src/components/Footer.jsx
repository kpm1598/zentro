import { Link } from 'react-router-dom';
import { Logo } from './Navbar.jsx';
import Icon from './Icon.jsx';
import { footerLinks } from '../data/navigation.js';
import { services } from '../data/services.js';
import { site } from '../config/site.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo dark />
          <p className="footer-tagline">{site.tagline}</p>
          <p>
            We help local businesses grow digitally through professional websites, smart
            automation and seamless customer experiences.
          </p>
          <p className="footer-location">
            <Icon name="pin" size={16} /> {site.location}
          </p>
          {(site.instagramUrl || site.linkedinUrl) && (
            <ul className="footer-social">
              {site.instagramUrl && (
                <li>
                  <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
              )}
              {site.linkedinUrl && (
                <li>
                  <a href={site.linkedinUrl} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>

        <nav className="footer-col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            {services.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Start a project</h3>
          <p>Tell us about your business and what you want to improve. We reply with clear next steps — no pressure, no jargon.</p>
          <Link to="/contact" className="btn btn-light btn-small">
            Contact ZENTRO
            <Icon name="arrow" size={16} />
          </Link>
          {site.email && (
            <p className="footer-email">
              <Icon name="mail" size={16} /> <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          )}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} ZENTRO. All rights reserved.</p>
        <p>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span aria-hidden="true"> · </span>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </p>
      </div>
    </footer>
  );
}
