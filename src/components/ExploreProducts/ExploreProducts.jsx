import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './ExploreProducts.css';

const products = [
  {
    title: 'SEAL PRO Type 1',
    desc: 'Premium polymer-modified tile adhesive for interior walls and floors. Exceptional open time and workability.',
    image: '/cards/Whisk_6bcb4216ec767e7932348b3e361aeaa9dr.png',
  },
  {
    title: 'SEAL PRO Type 2',
    desc: 'High-performance adhesive for heavy tiles, exterior cladding, and wet areas. Superior flexibility and bond strength.',
    image: '/cards/Whisk_c6318cb8f61651a87a14dd8f96edb5d3dr.png',
  },
];

const ExploreProducts = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="explore-products section-padding" id="products" ref={ref}>
      <div className="container">
        <motion.div
          className="explore-products__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Collection</p>
          <h2 className="section-heading section-heading--light">
            Explore Our Products
          </h2>
          <p className="section-subtext" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Two meticulously formulated adhesives designed to meet the demands of 
            every tiling project — from luxury residences to commercial landmarks.
          </p>
        </motion.div>
      </div>

      <div className="explore-products__grid">
        {products.map((product, i) => (
          <motion.div
            className="explore-products__card"
            key={i}
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
          >
            <div className="explore-products__image-wrap">
              <img src={product.image} alt={product.title} />
            </div>
            <h3 className="explore-products__card-title">{product.title}</h3>
            <p className="explore-products__card-desc">{product.desc}</p>
            <a href="#contact" className="explore-products__card-link">
              Request Sample →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExploreProducts;
