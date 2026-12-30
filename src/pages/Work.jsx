import useSeo from '../components/useSeo.js';
import Icon from '../components/Icon.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { PrimaryButton } from '../components/Buttons.jsx';
import { ProjectCard, FinalCta } from '../components/Cards.jsx';
import { projects } from '../data/projects.js';

export default function Work() {
  useSeo(
    'Our Work — ZENTRO Concept Projects',
    'Concept website projects by ZENTRO for restaurants, salons and retail shops — clearly labelled, showing the design and features your business can have.',
    '/work',
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Our Work</p>
          <h1>Concepts that show what is possible.</h1>
          <p className="lead">
            We would rather show you honest concept work than invent a client list. Each project
            below was designed by ZENTRO to demonstrate the structure, design quality and
            features we build for local businesses.
          </p>
          <div className="honesty-note" style={{ marginTop: '2rem', maxWidth: '820px' }}>
            <Icon name="shield" size={22} />
            <p>
              <strong>Honest labelling:</strong> these are concept projects, not commissioned
              client work. When genuine client projects are complete — and shared with the
              client&apos;s permission — they will appear here with real results.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <div className="grid-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <SectionHeading
            eyebrow="Project details"
            title="What each concept includes."
          />
          {projects.map((project) => (
            <article key={project.id} id={project.id} className="work-detail">
              <div className="work-detail-media">
                <img src={project.image} alt={project.alt} loading="lazy" />
                <span className="concept-badge">Concept project</span>
              </div>
              <div>
                <p className="project-meta">
                  {project.industry} · {project.type}
                </p>
                <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>{project.name}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.08rem' }}>
                  {project.description}
                </p>
                <ul className="check-list">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>
                      <Icon name="check" size={19} />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <ul className="tag-list" style={{ marginTop: '1.6rem' }} aria-label="Technology stack">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <PrimaryButton to="/contact">Build something like this</PrimaryButton>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
