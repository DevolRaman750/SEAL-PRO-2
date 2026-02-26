import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import './Reviews.css';

const reviewsData = [
  {
    text: 'SEAL PRO has transformed our approach to large-scale tiling projects. The bond strength and consistency are unmatched in the Indian market.',
    name: 'Rajesh Mehta',
    role: 'Chief Architect, Mehta & Associates',
    initials: 'RM',
  },
  {
    text: 'We switched to SEAL PRO two years ago and haven\'t looked back. Zero complaints from any of our 200+ residential projects.',
    name: 'Priya Sharma',
    role: 'Director, BuildCraft Construction',
    initials: 'PS',
  },
  {
    text: 'The product quality is exceptional, and their technical support team truly understands the demands of premium construction.',
    name: 'Amit Patel',
    role: 'Sr. Project Manager, InfraMax',
    initials: 'AP',
  },
];

const Reviews = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const next = () => setCurrent((prev) => (prev + 1) % reviewsData.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);

  const review = reviewsData[current];

  return (
    <section className="reviews section-padding" ref={ref}>
      <div className="container">
        <motion.div
          className="reviews__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Testimonials</p>
          <h2 className="section-heading">What Our Partners Say</h2>
          <p className="section-subtext">
            Hear from architects, builders, and contractors who trust SEAL PRO 
            for their most ambitious projects.
          </p>
        </motion.div>

        <motion.div
          className="reviews__slider"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="reviews__card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <div className="reviews__quote-mark">"</div>
              <div className="reviews__stars">★★★★★</div>
              <p className="reviews__text">{review.text}</p>
              <div className="reviews__author">
                <div className="reviews__author-avatar">{review.initials}</div>
                <span className="reviews__author-name">{review.name}</span>
                <span className="reviews__author-role">{review.role}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="reviews__nav">
            {reviewsData.map((_, i) => (
              <button
                key={i}
                className={`reviews__dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>

          <div className="reviews__arrows">
            <button className="reviews__arrow" onClick={prev}>←</button>
            <button className="reviews__arrow" onClick={next}>→</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
