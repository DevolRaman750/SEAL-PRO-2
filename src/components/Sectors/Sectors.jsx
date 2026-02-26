import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Sectors.css';

const sectorsData = [
  {
    title: 'Airport',
    desc: 'International terminals and luxury lounges',
    image: '/sectors/airport.png',
  },
  {
    title: 'Railway',
    desc: 'Metro stations and high-speed rail hubs',
    image: '/sectors/railway.png',
  },
  {
    title: 'Government',
    desc: 'Public infrastructure and civic buildings',
    image: '/sectors/public sectors.png',
  },
  {
    title: 'Real Estate',
    desc: 'Premium residences and commercial towers',
    image: '/sectors/airport.png',
  },
];

const Sectors = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="sectors section-padding" id="sectors" ref={ref}>
      <div className="container">
        <motion.div
          className="sectors__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Industries</p>
          <h2 className="section-heading">Sectors We Serve</h2>
          <p className="section-subtext">
            From iconic airports to luxury residences — SEAL PRO is the preferred 
            adhesive brand across India's most demanding sectors.
          </p>
        </motion.div>

        <div className="sectors__grid">
          {sectorsData.map((sector, i) => (
            <motion.div
              className="sectors__card"
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
            >
              <div className="sectors__image-wrap">
                <img src={sector.image} alt={sector.title} />
              </div>
              <h3 className="sectors__card-title">{sector.title}</h3>
              <p className="sectors__card-desc">{sector.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sectors;
