import { useEffect, useState } from 'react';
import { navLinks } from '../../data/navigation';
import './Navbar.scss';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className="site-nav">
      <div className="container site-nav__inner">
        <div className="site-nav__left">
          <a href="#home" className="site-nav__logo" aria-label="Brandname home">
            Eduskema
          </a>

          <nav className={`site-nav__links ${open ? 'is-open' : ''}`}>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-nav__cta">
          <a href="#login" className="site-nav__login">Login</a>
          <a href="#join" className="btn btn-sage site-nav__join d-flex gap-3">
            <span>JOIN US</span>
            <span className="site-nav__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>

        <button
          type="button"
          className={`site-nav__burger ${open ? 'is-open' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
