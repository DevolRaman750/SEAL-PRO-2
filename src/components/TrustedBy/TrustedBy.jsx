import React from 'react';
import './TrustedBy.css';

// Using text-based logos since we don't have logo image files
const logos = [
  'Ambuja Cements', 'ACC Limited', 'UltraTech', 'Dalmia Bharat',
  'Shree Cement', 'JK Lakshmi', 'Birla Corp', 'Orient Cement',
  'Ramco Cements', 'India Cements', 'Nuvoco Vistas', 'Star Cement',
];

const TrustedBy = () => {
  return (
    <section className="trusted">
      <p className="trusted__label">Trusted by Industry Leaders</p>
      <div className="trusted__marquee">
        {[0, 1].map((set) => (
          <div className="trusted__logo-set" key={set}>
            {logos.map((logo, i) => (
              <span
                key={`${set}-${i}`}
                className="trusted__logo"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: '#222',
                  whiteSpace: 'nowrap',
                  letterSpacing: '1px',
                  height: 'auto',
                  filter: 'none',
                  opacity: 0.35,
                  transition: 'all 0.4s ease',
                }}
              >
                {logo}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustedBy;
