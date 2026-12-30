import useSeo from '../components/useSeo.js';
import { PrimaryButton, GhostButton } from '../components/Buttons.jsx';

export default function NotFound() {
  useSeo(
    'Page Not Found — ZENTRO',
    'The page you are looking for does not exist. Explore ZENTRO services or contact us to start your project.',
    '/404',
  );
  return (
    <section className="not-found">
      <div className="container">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>This page does not exist.</h1>
        <p>
          The link may be old or mistyped. Head back home, explore our services, or talk to us
          about your project.
        </p>
        <div className="hero-actions">
          <PrimaryButton to="/">Go to Homepage</PrimaryButton>
          <GhostButton to="/contact">Contact ZENTRO</GhostButton>
        </div>
      </div>
    </section>
  );
}
