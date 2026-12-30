import useSeo from '../components/useSeo.js';
import Icon from '../components/Icon.jsx';
import { PrimaryButton } from '../components/Buttons.jsx';
import { FinalCta } from '../components/Cards.jsx';
import { services } from '../data/services.js';

export default function Services() {
  useSeo(
    'Services — ZENTRO Digital Solutions Studio',
    'Website development, WhatsApp integration, booking systems, product catalogues, business automation and maintenance for local businesses in Bengaluru.',
    '/services',
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1>Digital services, explained simply.</h1>
          <p className="lead">
            Everything below is designed for local and small businesses: clear scope, practical
            features and support from a real person. Not sure what you need? Start with a
            conversation — we will recommend only what fits your business.
          </p>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: '1rem' }}>
        <div className="container">
          {services.map((service) => (
            <article key={service.id} id={service.id} className="service-detail">
              <div className="service-detail-aside">
                <div className="card-icon">
                  <Icon name={service.icon} size={24} />
                </div>
                <h2>{service.title}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.08rem' }}>{service.short}</p>
                <PrimaryButton to="/contact">Discuss this service</PrimaryButton>
              </div>
              <div>
                <div className="detail-block">
                  <h3>What it is</h3>
                  <p>{service.what}</p>
                </div>
                <div className="detail-block">
                  <h3>Who needs it</h3>
                  <p>{service.who}</p>
                </div>
                <div className="detail-block">
                  <h3>Problems it solves</h3>
                  <ul>
                    {service.problems.map((problem) => (
                      <li key={problem}>{problem}</li>
                    ))}
                  </ul>
                </div>
                <div className="detail-block">
                  <h3>Features included</h3>
                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="example-box">
                  <p>
                    <strong>Example: </strong>
                    {service.example}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
