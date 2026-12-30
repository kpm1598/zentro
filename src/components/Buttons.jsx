import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { whatsappLink, defaultWhatsAppMessage } from '../config/site.js';

export function PrimaryButton({ to, children, className = '' }) {
  return (
    <Link to={to} className={`btn btn-primary ${className}`}>
      {children}
      <Icon name="arrow" size={17} />
    </Link>
  );
}

export function GhostButton({ to, children, className = '' }) {
  return (
    <Link to={to} className={`btn btn-ghost ${className}`}>
      {children}
    </Link>
  );
}

// WhatsApp CTA: opens click-to-chat when a number is configured in
// src/config/site.js; otherwise routes to the contact page so the
// visitor never hits a broken link.
export function WhatsAppButton({ message = defaultWhatsAppMessage, children, className = '' }) {
  const href = whatsappLink(message);
  if (!href) {
    return (
      <Link to="/contact" className={`btn btn-whatsapp ${className}`}>
        <Icon name="chat" size={18} />
        {children || 'Message us on WhatsApp'}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`btn btn-whatsapp ${className}`}>
      <Icon name="chat" size={18} />
      {children || 'Message us on WhatsApp'}
    </a>
  );
}
