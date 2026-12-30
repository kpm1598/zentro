import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="card-icon">
        <Icon name={service.icon} size={24} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <Link to={`/services#${service.id}`} className="text-link">
        Learn more <Icon name="arrow" size={16} />
      </Link>
    </article>
  );
}

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-media">
        <img src={project.image} alt={project.alt} loading="lazy" />
        <span className="concept-badge">Concept project</span>
      </div>
      <div className="project-body">
        <p className="project-meta">
          {project.industry} · {project.type}
        </p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technology and features">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link to={`/work#${project.id}`} className="text-link">
          View project <Icon name="arrow" size={16} />
        </Link>
      </div>
    </article>
  );
}

export function ProcessSteps() {
  const steps = [
    {
      title: 'Discover',
      text: 'We understand your business, your customers and what is not working today.',
    },
    {
      title: 'Plan',
      text: 'We agree the pages, features and content — with a clear scope before anything is built.',
    },
    {
      title: 'Build',
      text: 'We design and build your website, and you review it as it takes shape.',
    },
    {
      title: 'Launch',
      text: 'We go live, connect your WhatsApp and make sure everything works on real phones.',
    },
  ];
  return (
    <ol className="process-grid">
      {steps.map((step, i) => (
        <li key={step.title} className="process-step">
          <span className="process-number">{String(i + 1).padStart(2, '0')}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="container final-cta-inner">
        <p className="eyebrow eyebrow-gold">ZENTRO — Digital Solutions Studio</p>
        <h2>Ready to take your business forward?</h2>
        <p>
          Tell us about your business. We will explain exactly what we would build, what it
          includes and what happens next.
        </p>
        <Link to="/contact" className="btn btn-gold">
          Let&apos;s Talk About Your Project
          <Icon name="arrow" size={17} />
        </Link>
      </div>
    </section>
  );
}
