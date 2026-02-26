import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './OurProduct.css';

const OurProduct = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    'Superior bonding strength for all tile types',
    'Water-resistant formula for wet areas',
    'Flexible adhesion prevents cracking',
    'Easy application — smooth consistency',
  ];

  return (
    <section className="our-product section-padding" id="about" ref={ref}>
      <div className="our-product__inner">
        {/* Text */}
        <motion.div
          className="our-product__text"
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="section-label">Our Product</p>
          <div className="gold-line" />
          <h2 className="section-heading">
            Engineered for <br />Perfection
          </h2>
          <p className="our-product__description">
            SEAL PRO tile adhesive is meticulously crafted using advanced polymer 
            technology, delivering unrivaled bonding strength and flexibility. Every 
            batch undergoes rigorous quality testing to ensure premium performance 
            across residential and commercial projects.
          </p>
          <div className="our-product__features">
            {features.map((feat, i) => (
              <motion.div
                className="our-product__feature"
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              >
                <span className="our-product__feature-icon">✓</span>
                {feat}
              </motion.div>
            ))}
          </div>
          <a href="#products" className="btn-gold">Discover More</a>
        </motion.div>

        {/* Visual */}
        <motion.div
          className="our-product__visual"
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="our-product__deco" />
          <img
            src="/cards/Whisk_6bcb4216ec767e7932348b3e361aeaa9dr.png"
            alt="SEAL PRO product"
            className="our-product__image-main"
          />
          <div className="our-product__float-card">
            <div className="our-product__float-number">A+</div>
            <div className="our-product__float-label">Quality Grade</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurProduct;
