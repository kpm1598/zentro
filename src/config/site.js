// ============================================================
// ZENTRO — central site configuration
// Edit ONLY this file to update contact details across the site.
// Leave a field empty ('') until the real detail is ready —
// the site handles empty fields gracefully (no broken links).
// ============================================================

export const site = {
  name: 'ZENTRO',
  category: 'Digital Solutions Studio',
  tagline: 'Your Business. Digitally Better.',
  location: 'Bengaluru, Karnataka, India',

  // WhatsApp number in international format, digits only.
  // Example: '919876543210' (91 = India). Empty = WhatsApp
  // buttons route to the contact page instead.
  whatsappNumber: '',

  email: '', // e.g. 'hello@zentro.example'
  instagramUrl: '', // e.g. 'https://instagram.com/yourhandle'
  linkedinUrl: '', // e.g. 'https://linkedin.com/company/yourpage'
  address: '', // Full postal address, once finalised
  domain: '', // e.g. 'https://zentro.example' — used for canonical/OG URLs
};

// Build a WhatsApp click-to-chat link, or null if no number is set.
// Note: this is a click-to-chat link only — it does not send
// automated messages.
export function whatsappLink(message = '') {
  if (!site.whatsappNumber) return null;
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsAppMessage =
  'Hello ZENTRO, I would like to discuss a website for my business.';
