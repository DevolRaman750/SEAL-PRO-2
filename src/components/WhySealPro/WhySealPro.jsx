import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './WhySealPro.css';

const pillars = [
  {
    icon: '🌿',
    title: 'Sustainability',
    desc: 'Eco-conscious formulations that minimize environmental impact without compromising on performance or durability.',
  },
  {
    icon: '🔍',
    title: 'Transparency',
    desc: 'Full ingredient disclosure and rigorous third-party testing ensure you know exactly what goes into every product.',
  },
  {
    icon: '⚡',
    title: 'Technology Leadership',
    desc: 'Pioneering polymer adhesive technology backed by continuous R&D investment and industry-leading innovation.',
  },
];

const WhySealPro = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="why-sealpro section-padding" ref={ref}>
      <div className="container">
        <motion.div
          className="why-sealpro__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Why Choose Us</p>
          <h2 className="section-heading">The SEAL PRO Difference</h2>
          <p className="section-subtext">
            Three foundational pillars define everything we do — from research 
            to the final product that reaches your project site.
          </p>
        </motion.div>

        <div className="why-sealpro__grid">
          {pillars.map((pillar, i) => (
            <motion.div
              className="why-sealpro__card"
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            >
              <div className="why-sealpro__icon">{pillar.icon}</div>
              <h3 className="why-sealpro__card-title">{pillar.title}</h3>
              <p className="why-sealpro__card-desc">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySealPro;
