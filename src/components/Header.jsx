import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaMoon, FaSun } from 'react-icons/fa';
import { navLinks } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useScrollReveal';

function Header({ darkMode, toggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const navTo = (href) => (href === '#projects' && !isHome ? '/projects' : isHome ? href : `/${href}`);

  const onNavClick = (e, href) => {
    setMenuOpen(false);
    if (isHome) scrollToSection(e, href);
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header-wrap">
        <Link to="/" className="logo">
          <span className="logo-mark">M</span>
          <span className="logo-text">Amged</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
          {navLinks.map((link) =>
            isHome ? (
              <button key={link.href} type="button" onClick={(e) => onNavClick(e, link.href)}>
                {link.label}
              </button>
            ) : (
              <Link key={link.href} to={navTo(link.href)}>{link.label}</Link>
            )
          )}
        </nav>

        <div className="header-end">
          <button type="button" className="icon-btn" onClick={toggleDarkMode} aria-label="Theme">
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button
            type="button"
            className={`burger ${menuOpen ? 'burger--open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
