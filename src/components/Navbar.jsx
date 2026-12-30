import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../data/navigation.js';
import Icon from './Icon.jsx';

export function Logo({ dark = false }) {
  return (
    <Link to="/" className={`logo ${dark ? 'logo-dark' : ''}`} aria-label="ZENTRO — home">
      <span className="logo-mark" aria-hidden="true">
        Z
      </span>
      <span className="logo-word">
        ZENTRO<span className="logo-dot">.</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="announcement-bar">
        <p>Helping Bengaluru businesses grow digitally.</p>
      </div>
      <nav className="nav container" aria-label="Main navigation">
        <Logo />
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={({ isActive }) => (isActive ? 'active' : '')} end={link.to === '/'}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <Link to="/contact" className="btn btn-primary btn-small nav-cta">
            Start a Project
            <Icon name="arrowUpRight" size={16} />
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? 'bar open-1' : 'bar'} />
            <span className={open ? 'bar open-2' : 'bar'} />
          </button>
        </div>
      </nav>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'open' : ''}`} hidden={!open}>
        <ul>
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={({ isActive }) => (isActive ? 'active' : '')} end={link.to === '/'}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/faq" className={({ isActive }) => (isActive ? 'active' : '')}>
              FAQ
            </NavLink>
          </li>
        </ul>
        <Link to="/contact" className="btn btn-primary mobile-menu-cta">
          Start a Project
          <Icon name="arrowUpRight" size={16} />
        </Link>
      </div>
    </header>
  );
}
