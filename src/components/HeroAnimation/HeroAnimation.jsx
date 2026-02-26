import React, { useState, useEffect, useRef } from 'react';
import './HeroAnimation.css';

const TOTAL_FRAMES = 80;
const framePrefix = '/HeroAnimation/Smooth_cinematic_transition_202602231629_fwir_';

const HeroAnimation = () => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const sectionRef = useRef(null);

  // Preload frames
  useEffect(() => {
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `${framePrefix}${String(i).padStart(3, '0')}.jpg`;
    }
  }, []);

  // Scroll-driven animation
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;
      const sectionH = sectionRef.current.offsetHeight;

      // Calculate progress through section
      const scrollProgress = Math.max(0, Math.min(1,
        (windowH - rect.top) / (windowH + sectionH)
      ));

      const frame = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(scrollProgress * TOTAL_FRAMES)
      );
      setCurrentFrame(frame);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero-animation" ref={sectionRef}>
      <div className="hero-animation__canvas">
        {Array.from({ length: TOTAL_FRAMES }, (_, i) => (
          <img
            key={i}
            src={`${framePrefix}${String(i).padStart(3, '0')}.jpg`}
            alt=""
            className={i === currentFrame ? 'active' : ''}
            loading={i < 10 ? 'eager' : 'lazy'}
          />
        ))}
      </div>

      <div className="hero-animation__overlay" />

      <div className="hero-animation__content">
        <p className="hero-animation__label">Cinematic Precision</p>
        <h2 className="hero-animation__title">
          Where Engineering Meets Artistry
        </h2>
        <p className="hero-animation__sub">
          Every SEAL PRO product is a testament to decades of adhesive innovation — 
          bonding surfaces with unmatched elegance and strength.
        </p>
      </div>
    </section>
  );
};

export default HeroAnimation;
