import useSeo from '../components/useSeo.js';
import Icon from '../components/Icon.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ProcessSteps, FinalCta } from '../components/Cards.jsx';

const values = [
  {
    icon: 'shield',
    title: 'Honesty first',
    text: 'No fake clients, no invented numbers, no promises we cannot keep. What we show you is what you get.',
  },
  {
    icon: 'chat',
    title: 'Simple communication',
    text: 'Plain language, clear scope and regular updates. You always know what is happening with your project.',
  },
  {
    icon: 'layout',
    title: 'Design with purpose',
    text: 'Beautiful is not enough. Every page is designed to help a customer decide and contact you.',
  },
  {
    icon: 'workflow',
    title: 'Practical technology',
    text: 'We use technology that solves real problems for small businesses — not complexity for its own sake.',
  },
];

export default function About() {
  useSeo(
    'About ZENTRO — Digital Solutions Studio, Bengaluru',
    'ZENTRO is a Bengaluru digital solutions studio helping local businesses grow with professional websites, WhatsApp integration and practical automation.',
    '/about',
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About ZENTRO</p>
          <h1>A small studio with a clear purpose.</h1>
          <p className="lead">
            ZENTRO is a digital solutions studio in Bengaluru, built for the businesses that make
            a neighbourhood work — the salon, the café, the shop on the corner, the service
            provider everyone recommends.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container split">
          <div>
            <SectionHeading eyebrow="Our story" title="Local businesses deserve better digital tools." />
            <p>
              Large companies have teams for websites, bookings and customer communication.
              Local businesses usually have one owner doing everything — serving customers,
              managing staff, and somehow also handling Instagram, calls and messages.
            </p>
            <p>
              ZENTRO exists to close that gap. We build professional websites connected to
              WhatsApp, add practical automation where it genuinely helps, and support you after
              launch — so your digital presence works as hard as you do, without commission to
              any marketplace app and without technical headaches.
            </p>
            <p>
              We are a small, focused team, and the founder personally handles your project and
              support. When you work with ZENTRO, you know exactly who is responsible for your
              website.
            </p>
          </div>
          <div className="split-media">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
              alt="Welcoming local café interior in warm light"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <h3>Our Mission</h3>
              <p>Make practical digital technology accessible to small businesses.</p>
            </div>
            <div className="mission-card">
              <h3>Our Vision</h3>
              <p>Help local businesses build stronger digital identities and better customer experiences.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="The team"
            title="Small, focused and accountable."
            text="No account-manager maze. A compact team where every role has a clear job — and the founder is personally responsible for your project."
          />
          <div className="team-grid">
            <article className="team-card">
              <div className="team-avatar" aria-hidden="true">
                KP
              </div>
              <h3>Kasim Patel</h3>
              <p className="team-role">Founder &amp; Project Lead · Bengaluru</p>
              <p>
                Kasim founded ZENTRO to give local businesses the kind of digital presence big
                brands take for granted. He leads every project personally — from the first
                conversation to launch and support.
              </p>
            </article>
            <article className="team-card">
              <div className="team-avatar role" aria-hidden="true">
                <Icon name="chat" size={26} />
              </div>
              <h3>Client Manager</h3>
              <p className="team-role">Client Communication</p>
              <p>
                Your first point of contact for enquiries, updates and follow-ups — making sure
                no message from you or your customers goes unanswered.
              </p>
            </article>
            <article className="team-card">
              <div className="team-avatar role" aria-hidden="true">
                <Icon name="monitor" size={26} />
              </div>
              <h3>Developer</h3>
              <p className="team-role">Build, QA &amp; Support</p>
              <p>
                Builds and tests every website on real devices, keeps content updated and makes
                sure everything keeps working after launch.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Core values" title="How we work, every time." />
          <div className="values-grid">
            {values.map((value) => (
              <article key={value.title} className="service-card">
                <div className="card-icon">
                  <Icon name={value.icon} size={24} />
                </div>
                <h3>{value.title}</h3>
                <p style={{ marginBottom: 0 }}>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="Working process"
            title="From first conversation to launch."
          />
          <ProcessSteps />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
