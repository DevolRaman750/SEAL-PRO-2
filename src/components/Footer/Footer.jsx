import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div>
            <div className="footer__brand-name">
              SEAL<span>PRO</span>
            </div>
            <p className="footer__brand-desc">
              India's premium tile adhesive brand — engineered for perfection, 
              trusted by architects and builders nationwide.
            </p>
            <div className="footer__socials">
              {['In', 'Tw', 'Ig', 'Fb'].map((s) => (
                <a key={s} href="#" className="footer__social-link">{s}</a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="footer__col-title">Products</h4>
            <div className="footer__col-links">
              <a href="#" className="footer__col-link">Type 1 Adhesive</a>
              <a href="#" className="footer__col-link">Type 2 Adhesive</a>
              <a href="#" className="footer__col-link">Tile Grout</a>
              <a href="#" className="footer__col-link">Waterproofing</a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="footer__col-title">Company</h4>
            <div className="footer__col-links">
              <a href="#" className="footer__col-link">About Us</a>
              <a href="#" className="footer__col-link">Our Story</a>
              <a href="#" className="footer__col-link">Certifications</a>
              <a href="#" className="footer__col-link">Careers</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer__col-title">Contact</h4>
            <div className="footer__col-links">
              <a href="mailto:info@sealpro.in" className="footer__col-link">info@sealpro.in</a>
              <a href="tel:+919876543210" className="footer__col-link">+91 98765 43210</a>
              <span className="footer__col-link" style={{ cursor: 'default' }}>Mumbai, India</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 <a href="#">SEAL PRO</a>. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link">Privacy Policy</a>
            <a href="#" className="footer__bottom-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
