import useSeo from '../components/useSeo.js';
import Icon from '../components/Icon.jsx';
import { PrimaryButton } from '../components/Buttons.jsx';
import { FinalCta } from '../components/Cards.jsx';

const solutions = [
  {
    id: 'retail',
    icon: 'store',
    eyebrow: 'Retail & Shops',
    title: 'Your full range, visible beyond your shop door.',
    text: 'Customers browse your products at home, on the bus, or from your Instagram link — then enquire or order on WhatsApp with the product name already filled in.',
    benefits: [
      'Product catalogue organised by category, with photos and descriptions',
      'One-tap WhatsApp enquiry or ordering on every product',
      'One link to share on Instagram, WhatsApp status and Google',
      'New arrivals added without rebuilding the website',
    ],
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop',
    alt: 'Boutique clothing rack in a retail shop',
    previewTitle: 'New product enquiry',
    previewText: 'Product name included · Straight to your WhatsApp',
  },
  {
    id: 'restaurants',
    icon: 'utensils',
    eyebrow: 'Restaurants & Cafés',
    title: 'Menus, bookings and enquiries — without app commission.',
    text: 'Guests check your menu, photos, timings and location on their phone, then request a table or ask a question on WhatsApp. You keep the customer relationship — and the margin.',
    benefits: [
      'Digital menu that is easy to read and update',
      'Table reservation requests in a clear format',
      'Gallery, timings, location and click-to-call upfront',
      'Festival menus and offers updated quickly',
    ],
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    alt: 'Warm restaurant dining room with set tables',
    previewTitle: 'Table request received',
    previewText: 'Date, time and guests included',
  },
  {
    id: 'salons',
    icon: 'scissors',
    eyebrow: 'Salons & Studios',
    title: 'Appointments that book themselves, even after closing time.',
    text: 'Clients see your services and prices, choose a time that suits them, and the request reaches your WhatsApp organised and ready to confirm. No booking-app commission, ever.',
    benefits: [
      'Service listings with clear, honest pricing',
      'Appointment requests with service, date and time',
      'Booking notifications on WhatsApp',
      'Photos that show your work and your space',
    ],
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop',
    alt: 'Bright, modern salon interior with styling chairs',
    previewTitle: 'New appointment request',
    previewText: 'Service and time included · Ready to confirm',
  },
  {
    id: 'services',
    icon: 'briefcase',
    eyebrow: 'Local Service Providers',
    title: 'Turn searches into enquiries, and enquiries into customers.',
    text: 'Whether you repair, teach, consult or care — a clear service website with a simple lead form makes it easy for nearby customers to choose you and contact you.',
    benefits: [
      'Service pages that explain exactly what you offer',
      'Lead forms that capture name, number and requirement',
      'Enquiry tracking so no lead is forgotten',
      'WhatsApp follow-up in one tap',
    ],
    image:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop',
    alt: 'Two professionals discussing work in a modern office',
    previewTitle: 'New lead received',
    previewText: 'Name, number and requirement recorded',
  },
];

export default function Solutions() {
  useSeo(
    'Solutions by Industry — ZENTRO',
    'Website and WhatsApp solutions for retail shops, restaurants, salons and local service providers in Bengaluru.',
    '/solutions',
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Solutions</p>
          <h1>Designed for your kind of business.</h1>
          <p className="lead">
            A salon does not need what a restaurant needs. Each ZENTRO solution is shaped around
            how your customers find you, decide, and get in touch.
          </p>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: '1rem' }}>
        <div className="container">
          {solutions.map((solution, index) => (
            <article
              key={solution.id}
              id={solution.id}
              className={`solution-block ${index % 2 === 1 ? 'flip' : ''}`}
            >
              <div className="solution-media">
                <img src={solution.image} alt={solution.alt} loading="lazy" />
                <div className="ui-preview" aria-hidden="true">
                  <span className="card-icon">
                    <Icon name="chat" size={20} />
                  </span>
                  <span>
                    <strong>{solution.previewTitle}</strong>
                    <small>{solution.previewText}</small>
                  </span>
                </div>
              </div>
              <div>
                <p className="eyebrow">{solution.eyebrow}</p>
                <h2>{solution.title}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.08rem' }}>{solution.text}</p>
                <ul className="check-list">
                  {solution.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Icon name="check" size={19} />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: '2rem' }}>
                  <PrimaryButton to="/contact">Get this for my business</PrimaryButton>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
