import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, Menu, X } from 'lucide-react';
import LotusMark from './LotusMark';
import { site } from '../data/content';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Client Feedback', path: '/feedback' },
  { label: 'Contact', path: '/contact' },
];

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.body.classList.remove('menu-open');
  }, [pathname]);
  return null;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Astro Khushi Soni home">
          <span className="brand-icon"><LotusMark size={34}/></span>
          <span className="brand-copy"><strong>Astro Khushi Soni</strong><small>ASTROLOGY & GUIDANCE</small></span>
        </Link>
        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation" id="main-nav">
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/consultation" className="button button-primary mobile-book">Book a Consultation <ArrowUpRight size={16}/></Link>
        </nav>
        <Link to="/consultation" className="button button-primary header-book">Book a Consultation <ArrowUpRight size={16}/></Link>
        <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" className="menu-toggle" onClick={() => setOpen(v => !v)}>
          {open ? <X size={25}/> : <Menu size={25}/>}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-identity">
            <Link to="/" className="brand footer-brand"><span className="brand-icon"><LotusMark size={35}/></span><span className="brand-copy"><strong>Astro Khushi Soni</strong><small>ASTROLOGY & GUIDANCE</small></span></Link>
            <p>A quiet space for meaningful questions, self-reflection, and a little more clarity along the way.</p>
          </div>
          <div className="footer-links"><h4>EXPLORE</h4><Link to="/about">Our story</Link><Link to="/consultation">Consultations</Link><Link to="/reviews">Kind words</Link></div>
          <div className="footer-links"><h4>CONNECT</h4><Link to="/contact">Get in touch</Link><Link to="/feedback">Share your experience</Link>{site.contactEmail && <a href={`mailto:${site.contactEmail}`}><Mail size={15}/> Email</a>}{site.instagramUrl && <a href={site.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a>}</div>
          <div className="footer-note"><span className="tiny-stars">✦ &nbsp; ✧ &nbsp; ✦</span><p>“A little stillness can reveal a whole new perspective.”</p></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Astro Khushi Soni. All rights reserved.</span><span>Guidance for reflection, not professional medical, legal, or financial advice.</span></div>
      </div>
    </footer>
  );
}

export function PageTitle({eyebrow, title, description, children, center = false}) {
  return (
    <section className={`page-heading ${center ? 'center' : ''}`}>
      <div className="page-heading-glow" aria-hidden="true"/>
      <div className="container page-heading-content">
        <span className="eyebrow"><span className="eyebrow-star">✦</span> {eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({eyebrow, title, description, center = false}) {
  return (
    <div className={`section-heading ${center ? 'center' : ''}`}>
      <span className="eyebrow"><span className="eyebrow-star">✦</span> {eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function MainLayout({ children }) {
  return <><ScrollToTop/><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></>;
}
