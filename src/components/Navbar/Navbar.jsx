import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Products', href: '#products' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Sectors', href: '#sectors' },
    { label: 'Contact', href: '#contact' },
  ];

  const companyDropdown = ['About Us', 'Our Story', 'Certifications', 'Careers'];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--transparent'}`}>
        <div className="navbar__inner">
          {/* Logo */}
          <a href="#hero" className="navbar__logo">
            <span className="navbar__logo-text">
              SEAL<span className="navbar__logo-accent">PRO</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="navbar__links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}

            {/* Company Dropdown */}
            <div className="navbar__dropdown">
              <span className="navbar__link">
                Company ▾
              </span>
              <div className="navbar__dropdown-menu">
                {companyDropdown.map((item) => (
                  <a key={item} href="#" className="navbar__dropdown-item">
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <a href="#contact" className="btn-gold navbar__cta">Get Quote</a>
          </div>

          {/* Mobile Toggle */}
          <button className="navbar__toggle" onClick={() => setMobileOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`navbar__mobile-menu ${mobileOpen ? 'active' : ''}`}>
        <button className="navbar__mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="navbar__mobile-link"
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
};

export default Navbar;
