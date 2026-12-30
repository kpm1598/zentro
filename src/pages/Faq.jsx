import { useState } from 'react';
import useSeo from '../components/useSeo.js';
import SectionHeading from '../components/SectionHeading.jsx';
import { FinalCta } from '../components/Cards.jsx';

const faqs = [
  {
    question: 'What does ZENTRO build?',
    answer:
      'Professional websites for local businesses, with WhatsApp integration for enquiries, bookings and orders. We also build product catalogues, booking systems and practical business automation, and we maintain the websites we launch.',
  },
  {
    question: 'Who is ZENTRO for?',
    answer:
      'Local and small businesses in Bengaluru and beyond — retail shops, restaurants and cafés, salons and studios, clinics and independent service providers who want a credible online presence without technical complexity.',
  },
  {
    question: 'How does WhatsApp booking work?',
    answer:
      'Your website includes booking and enquiry buttons. When a customer taps one, WhatsApp opens with a pre-filled message containing the service, date and time they chose. The request arrives in your WhatsApp, and you confirm directly with the customer. There is no commission to any booking app.',
  },
  {
    question: 'Do I need technical knowledge to manage my website?',
    answer:
      'No. We design everything to be simple, explain how it works in plain language, and offer maintenance plans where updates, backups and technical support are handled for you.',
  },
  {
    question: 'Can you update my prices, photos or menu later?',
    answer:
      'Yes. Content updates are part of our maintenance service — send us the change on WhatsApp and we update the website for you. Seasonal menus, festival offers and new product photos are all routine.',
  },
  {
    question: 'Will my website work on mobile phones?',
    answer:
      'Yes — mobile-first is our standard. Most local customers search and book on their phones, so every page is designed for small screens first and then scaled up for tablet and desktop.',
  },
  {
    question: 'How long does a website take?',
    answer:
      'It depends on the scope — number of pages, catalogue size and features. After our first conversation we agree a clear scope and timeline before building, and keep you updated as it takes shape.',
  },
  {
    question: 'What do you need from me to start?',
    answer:
      'Your business details, services or products, prices if you want them shown, photos if you have them, and your WhatsApp number for enquiries. If you do not have photos or written content, we will guide you on what to collect.',
  },
  {
    question: 'Do you work with businesses outside Bengaluru?',
    answer:
      'Yes. ZENTRO is based in Bengaluru, but websites, WhatsApp integration and support are all handled online, so we can work with local businesses anywhere in India.',
  },
  {
    question: 'How do we start?',
    answer:
      'Send us a project enquiry from the contact page or message us on WhatsApp. We will discuss your business, recommend what fits, and agree a clear scope before anything is built.',
  },
];

function FaqItem({ faq, open, onToggle, index }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <h3 style={{ margin: 0 }}>
        <button
          type="button"
          id={buttonId}
          className="faq-question"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          {faq.question}
          <span className="faq-icon" aria-hidden="true">
            +
          </span>
        </button>
      </h3>
      {open && (
        <div id={panelId} role="region" aria-labelledby={buttonId} className="faq-answer">
          <p>{faq.answer}</p>
        </div>
      )}
    </div>
  );
}

export default function Faq() {
  useSeo(
    'FAQ — ZENTRO Digital Solutions Studio',
    'Answers to common questions about ZENTRO websites, WhatsApp booking, timelines, maintenance and getting started.',
    '/faq',
  );
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">FAQ</p>
          <h1>Questions, answered clearly.</h1>
          <p className="lead">
            Everything local business owners usually ask before starting. Anything else — just
            message us.
          </p>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Common questions"
            title="Before you start"
          />
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                index={index}
                open={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
