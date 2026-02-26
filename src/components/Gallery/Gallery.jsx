import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Gallery.css';

const galleryImages = [
  { src: '/Carousal/Whisk_00e25dbddc853e9acaa4200d1c97e44edr.png', label: 'Modern Interior' },
  { src: '/Carousal/Whisk_71e051a06e315819fa541d8002e5f992dr.png', label: 'Marble Elegance' },
  { src: '/Carousal/Whisk_7d70100f26a875781554b7dd3ba510d2dr.png', label: 'Premium Finish' },
  { src: '/Carousal/Whisk_c6318cb8f61651a87a14dd8f96edb5d3dr.png', label: 'Luxury Tiling' },
  { src: '/Carousal/Whisk_00e25dbddc853e9acaa4200d1c97e44edr.png', label: 'Grand Lobby' },
  { src: '/Carousal/Whisk_71e051a06e315819fa541d8002e5f992dr.png', label: 'Artisan Craft' },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState({ active: false, src: '' });
  const scrollRef = useRef(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  // Drag scroll
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <section className="gallery section-padding" id="gallery" ref={ref}>
      <div className="container">
        <motion.div
          className="gallery__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Portfolio</p>
          <h2 className="section-heading">Inspiration Gallery</h2>
          <p className="section-subtext">
            A curated collection of our finest installations — where precision 
            adhesive meets world-class interior design.
          </p>
        </motion.div>
      </div>

      <div className="gallery__scroll-wrapper">
        <motion.div
          className="gallery__scroll-track"
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {galleryImages.map((img, i) => (
            <div
              className="gallery__item"
              key={i}
              onClick={() => setLightbox({ active: true, src: img.src })}
            >
              <img src={img.src} alt={img.label} draggable="false" />
              <span className="gallery__item-label">{img.label}</span>
              <span className="gallery__item-icon">⤢</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="gallery__nav">
        <button className="gallery__nav-btn" onClick={() => scroll('left')}>←</button>
        <button className="gallery__nav-btn" onClick={() => scroll('right')}>→</button>
      </div>

      {/* Lightbox */}
      <div
        className={`gallery__lightbox ${lightbox.active ? 'active' : ''}`}
        onClick={() => setLightbox({ active: false, src: '' })}
      >
        <button className="gallery__lightbox-close">✕</button>
        {lightbox.src && <img src={lightbox.src} alt="Gallery preview" />}
      </div>
    </section>
  );
};

export default Gallery;
