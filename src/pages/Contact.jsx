import { useMemo, useState } from 'react';
import useSeo from '../components/useSeo.js';
import Icon from '../components/Icon.jsx';
import { WhatsAppButton } from '../components/Buttons.jsx';
import { site, whatsappLink } from '../config/site.js';

const categories = [
  'Retail shop',
  'Restaurant / Café',
  'Salon / Studio',
  'Clinic / Healthcare',
  'Local service provider',
  'Other',
];

const serviceOptions = [
  'Business website',
  'Landing page',
  'WhatsApp integration',
  'Product catalogue website',
  'Booking system',
  'Business automation',
  'Website maintenance',
  'Not sure — need advice',
];

const budgetOptions = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  'Above ₹50,000',
  'Prefer to discuss',
];

const initialForm = {
  name: '',
  business: '',
  phone: '',
  email: '',
  category: '',
  service: '',
  budget: '',
  description: '',
};

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (form.business.trim().length < 2) errors.business = 'Please enter your business name.';
  const digits = form.phone.replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(digits.slice(-10)) || digits.length < 10 || digits.length > 13) {
    errors.phone = 'Enter a valid 10-digit mobile / WhatsApp number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.category) errors.category = 'Please select your business category.';
  if (!form.service) errors.service = 'Please select the service you need.';
  if (form.description.trim().length < 10) {
    errors.description = 'Tell us a little about your project (at least 10 characters).';
  }
  return errors;
}

export default function Contact() {
  useSeo(
    'Contact ZENTRO — Start Your Project',
    'Tell ZENTRO about your business and project. Professional websites, WhatsApp booking and automation for local businesses in Bengaluru.',
    '/contact',
  );

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(null);
  const [copied, setCopied] = useState(false);

  const message = useMemo(() => {
    if (!prepared) return '';
    const lines = [
      'Hello ZENTRO, I would like to discuss a project.',
      '',
      `Name: ${prepared.name}`,
      `Business: ${prepared.business}`,
      `Mobile / WhatsApp: ${prepared.phone}`,
      `Email: ${prepared.email}`,
      `Business category: ${prepared.category}`,
      `Service needed: ${prepared.service}`,
    ];
    if (prepared.budget) lines.push(`Estimated budget: ${prepared.budget}`);
    lines.push('', `Project details: ${prepared.description}`);
    return lines.join('\n');
  }, [prepared]);

  const waHref = prepared ? whatsappLink(message) : null;

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setPrepared(null);
      const firstField = Object.keys(validation)[0];
      document.getElementById(`field-${firstField}`)?.focus();
      return;
    }
    setPrepared({ ...form });
    setCopied(false);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const fieldProps = (field) => ({
    id: `field-${field}`,
    name: field,
    value: form[field],
    onChange: update(field),
    'aria-invalid': errors[field] ? 'true' : undefined,
    'aria-describedby': errors[field] ? `error-${field}` : undefined,
  });

  const errorText = (field) =>
    errors[field] ? (
      <p className="field-error" id={`error-${field}`} role="alert">
        {errors[field]}
      </p>
    ) : null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Let&apos;s talk about your project.</h1>
          <p className="lead">
            Tell us about your business and what you want to improve. We reply with clear next
            steps, an honest recommendation and no obligation.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container contact-grid">
          <div>
            <div className="contact-aside-card">
              <h2 style={{ fontSize: '1.6rem' }}>Prefer WhatsApp?</h2>
              <p>
                Message us directly and tell us about your business in your own words. We
                usually reply the same working day.
              </p>
              <WhatsAppButton>Chat on WhatsApp</WhatsAppButton>
              <p style={{ marginTop: '1.2rem', marginBottom: 0 }}>
                <Icon name="pin" size={16} /> {site.location}
              </p>
              {site.email && (
                <p style={{ marginTop: '0.5rem', marginBottom: 0 }}>
                  <Icon name="mail" size={16} />{' '}
                  <a href={`mailto:${site.email}`} style={{ color: 'var(--ivory)' }}>
                    {site.email}
                  </a>
                </p>
              )}
            </div>

            <ol className="contact-steps">
              <li>
                <span className="step-num">1</span>
                <span>
                  <strong>You tell us about your business</strong>
                  <span>Two minutes with the form, or a WhatsApp message.</span>
                </span>
              </li>
              <li>
                <span className="step-num">2</span>
                <span>
                  <strong>We discuss and recommend</strong>
                  <span>What your website should include — and what it does not need.</span>
                </span>
              </li>
              <li>
                <span className="step-num">3</span>
                <span>
                  <strong>You decide, with a clear scope</strong>
                  <span>Pages, features and next steps agreed before anything is built.</span>
                </span>
              </li>
            </ol>
          </div>

          <div>
            <form className="enquiry-form" onSubmit={onSubmit} noValidate>
              <h2 style={{ fontSize: '1.55rem' }}>Project enquiry</h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Fill this in and we will prepare your enquiry message, ready to send on
                WhatsApp.
              </p>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="field-name">Full name</label>
                  <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps('name')} />
                  {errorText('name')}
                </div>
                <div className="field">
                  <label htmlFor="field-business">Business name</label>
                  <input type="text" autoComplete="organization" placeholder="Your shop / brand" {...fieldProps('business')} />
                  {errorText('business')}
                </div>
                <div className="field">
                  <label htmlFor="field-phone">Mobile / WhatsApp number</label>
                  <input type="tel" autoComplete="tel" inputMode="tel" placeholder="98765 43210" {...fieldProps('phone')} />
                  {errorText('phone')}
                </div>
                <div className="field">
                  <label htmlFor="field-email">Email</label>
                  <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps('email')} />
                  {errorText('email')}
                </div>
                <div className="field">
                  <label htmlFor="field-category">Business category</label>
                  <select {...fieldProps('category')}>
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {errorText('category')}
                </div>
                <div className="field">
                  <label htmlFor="field-service">Required service</label>
                  <select {...fieldProps('service')}>
                    <option value="">Select service</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errorText('service')}
                </div>
                <div className="field full">
                  <label htmlFor="field-budget">
                    Estimated budget <span className="optional">(optional)</span>
                  </label>
                  <select {...fieldProps('budget')}>
                    <option value="">Select a range (optional)</option>
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="field-description">Project description</label>
                  <textarea
                    placeholder="Tell us about your business and what you want your website to do — for example: a salon website with services, prices and WhatsApp appointment booking."
                    {...fieldProps('description')}
                  />
                  {errorText('description')}
                </div>
              </div>
              <button type="submit" className="btn btn-primary form-submit">
                Prepare My Enquiry
                <Icon name="arrow" size={17} />
              </button>
              <p className="form-note">
                Your details stay in your browser until you choose to send the message. Nothing
                is submitted automatically.
              </p>

              {prepared && (
                <div className="enquiry-result" aria-live="polite">
                  <h3>Your enquiry is ready</h3>
                  <p>
                    This message has <strong>not</strong> been sent yet. Copy it, or open
                    WhatsApp to send it to us directly.
                  </p>
                  <div className="enquiry-message">{message}</div>
                  <div className="enquiry-actions">
                    {waHref && (
                      <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                        <Icon name="chat" size={18} />
                        Open WhatsApp &amp; Send
                      </a>
                    )}
                    <button type="button" className="btn btn-ghost" onClick={copyMessage}>
                      {copied ? 'Copied ✓' : 'Copy Message'}
                    </button>
                  </div>
                  {!waHref && (
                    <p style={{ marginTop: '1rem', marginBottom: 0, color: 'var(--text-muted)' }}>
                      WhatsApp sending will be available here once our business number is
                      published. Until then, please copy the message above.
                    </p>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
