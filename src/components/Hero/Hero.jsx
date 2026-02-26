import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      {/* Background Image */}
      <div className="hero__bg">
        <img
          src="/HeroSection/Whisk_232c83dc615292c81234c2ceec3c4664dr.png"
          alt="Luxury tile interior"
          loading="eager"
        />
      </div>

      {/* Overlay */}
      <div className="hero__overlay" />

      {/* Content */}
      <div className="hero__content">
        <p className="hero__label">Premium Tile Adhesive Solutions</p>
        <h1 className="hero__title">
          Experience the Feel of <em>Adhesive for Tiles</em> with SEAL PRO
        </h1>
        <p className="hero__subtitle">
          Crafted for perfection. Engineered for permanence. The gold standard 
          in tile adhesive technology trusted by world-class architects.
        </p>
        <div className="hero__actions">
          <a href="#products" className="btn-gold">Explore Products</a>
          <a href="#gallery" className="btn-outline">View Gallery</a>
        </div>
      </div>

      {/* Floating Accent */}
      <div className="hero__float-accent" />

      {/* Scroll Indicator */}
      <div className="hero__scroll-indicator">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
