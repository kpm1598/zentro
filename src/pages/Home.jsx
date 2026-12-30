import { Link } from 'react-router-dom';
import useSeo from '../components/useSeo.js';
import HeroVisual from '../components/HeroVisual.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Icon from '../components/Icon.jsx';
import { PrimaryButton, GhostButton } from '../components/Buttons.jsx';
import { ServiceCard, ProjectCard, ProcessSteps, FinalCta } from '../components/Cards.jsx';
import { featuredServices } from '../data/services.js';
import { projects } from '../data/projects.js';

const industries = [
  {
    icon: 'store',
    title: 'Retail & Shops',
    text: 'Product catalogues and WhatsApp ordering that sell beyond your shop door.',
    to: '/solutions#retail',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=900&auto=format&fit=crop',
    alt: 'Boutique clothing rack in a retail shop',
  },
  {
    icon: 'utensils',
    title: 'Restaurants & Cafés',
    text: 'Digital menus, table requests and enquiries without commission to any app.',
    to: '/solutions#restaurants',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=900&auto=format&fit=crop',
    alt: 'Café interior with tables and warm lighting',
  },
  {
    icon: 'scissors',
    title: 'Salons & Studios',
    text: 'Service listings and appointment requests that arrive organised on WhatsApp.',
    to: '/solutions#salons',
    image:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=900&auto=format&fit=crop',
    alt: 'Salon styling stations with mirrors and chairs',
  },
  {
    icon: 'briefcase',
    title: 'Small Service Businesses',
    text: 'Clear service pages and lead forms that turn searches into phone calls.',
    to: '/solutions#services',
    image:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=900&auto=format&fit=crop',
    alt: 'Two professionals discussing work in a modern office',
  },
];

const advantages = [
  {
    icon: 'layout',
    title: 'Designed around your business',
    text: 'No generic templates filled with your name. Your services, your prices, your customers — the website is built around how you actually work.',
  },
  {
    icon: 'phone',
    title: 'Mobile-first experiences',
    text: 'Most of your customers will find you on a phone. Every page is designed for small screens first, then scaled up beautifully.',
  },
  {
    icon: 'chat',
    title: 'Simple customer communication',
    text: 'Enquiries, bookings and orders arrive on WhatsApp with the details already filled in. No new app for you or your customers to learn.',
  },
  {
    icon: 'workflow',
    title: 'Practical automation',
    text: 'Instant enquiry alerts and organised records, so you reply faster and never lose a customer in a notebook or a missed call.',
  },
];

export default function Home() {
  useSeo(
    'ZENTRO — Digital Solutions Studio, Bengaluru',
    'ZENTRO builds professional websites, WhatsApp booking and smart automation for local businesses in Bengaluru. Your Business. Digitally Better.',
    '/',
  );

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">ZENTRO · Digital Solutions Studio · Bengaluru</p>
            <h1>Your Business Deserves a Better Digital Presence.</h1>
            <p className="lead">
              We build professional websites and smart automations that help businesses connect
              with customers, simplify operations and grow with confidence.
            </p>
            <div className="hero-actions">
              <PrimaryButton to="/contact">Start Your Project</PrimaryButton>
              <GhostButton to="/work">Explore Our Work</GhostButton>
            </div>
            <ul className="hero-points">
              <li>
                <Icon name="check" size={17} /> Websites + WhatsApp booking
              </li>
              <li>
                <Icon name="check" size={17} /> No commission to any app
              </li>
              <li>
                <Icon name="check" size={17} /> Built for local businesses
              </li>
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Introduction */}
      <section className="section section-white">
        <div className="container split">
          <div>
            <SectionHeading
              eyebrow="Who we help"
              title="Digital solutions for businesses that are ready to grow."
            />
            <p>
              Your customers already search, compare and message on their phones. If your
              business is hard to find — or hard to contact — they quietly choose someone else.
            </p>
            <p>
              ZENTRO is a Bengaluru-based digital solutions studio for local and small
              businesses. We combine professional website design with WhatsApp communication and
              practical automation, so getting customers becomes simpler, not more technical.
            </p>
            <div className="audience-row" aria-label="Businesses we serve">
              <span>Retail shops</span>
              <span>Restaurants &amp; cafés</span>
              <span>Salons &amp; studios</span>
              <span>Clinics</span>
              <span>Service providers</span>
              <span>Growing local brands</span>
            </div>
          </div>
          <div className="split-media">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop"
              alt="Small business owner accepting a payment from a customer"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Everything your business needs to be found, trusted and contacted."
            text="Three core services, designed to work together — a website that presents you properly, WhatsApp that makes contacting you effortless, and automation that keeps enquiries organised."
          />
          <div className="grid-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <p style={{ marginTop: '2.2rem' }}>
            <Link to="/services" className="text-link">
              View all services <Icon name="arrow" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* Why ZENTRO */}
      <section className="section section-forest">
        <div className="container">
          <SectionHeading
            dark
            eyebrow="Why ZENTRO"
            title="Technology should make business easier."
            text="You should not need to learn five new tools to get customers online. We keep the technology in the background and the results in front of you."
          />
          <div className="grid-4">
            {advantages.map((item) => (
              <article key={item.title} className="feature-card">
                <div className="card-icon">
                  <Icon name={item.icon} size={24} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Industries we serve"
            title="Built for the way local businesses actually run."
            text="Different businesses need different things from a website. Explore the solution designed for yours."
          />
          <div className="grid-4">
            {industries.map((industry) => (
              <Link key={industry.title} to={industry.to} className="industry-card">
                <img src={industry.image} alt={industry.alt} loading="lazy" />
                <div className="industry-card-body">
                  <h3>
                    <Icon name={industry.icon} size={20} />
                    {industry.title}
                  </h3>
                  <p>{industry.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work — concepts, clearly labelled */}
      <section className="section section-mist">
        <div className="container">
          <SectionHeading
            eyebrow="Our work"
            title="See what we can build for your business."
            text="These are concept projects designed by ZENTRO to show the quality, structure and features your website can have. Your project will be designed around your own brand and customers."
          />
          <div className="grid-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="Our process"
            title="Simple, clear and handled for you."
            text="Four steps from first conversation to a live website your customers can use."
          />
          <ProcessSteps />
        </div>
      </section>

      {/* Testimonials intentionally hidden until genuine, permissioned
          customer testimonials exist. */}

      <FinalCta />
    </>
  );
}
