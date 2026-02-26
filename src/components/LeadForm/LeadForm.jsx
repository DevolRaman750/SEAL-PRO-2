import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './LeadForm.css';

const LeadForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="lead-form section-padding" id="contact" ref={ref}>
      <div className="container">
        <div className="lead-form__inner">
          <motion.div
            className="lead-form__text"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label" style={{ color: 'var(--gold-primary)' }}>Get in Touch</p>
            <div className="gold-line" />
            <h2>Let's Build Something <em style={{ fontStyle: 'italic', color: 'var(--gold-primary)' }}>Extraordinary</em></h2>
            <p>
              Whether you're an architect, contractor, or distributor — 
              we'd love to discuss how SEAL PRO can elevate your next project.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {!submitted ? (
              <form className="lead-form__form" onSubmit={handleSubmit}>
                <div className="lead-form__field">
                  <input
                    type="text"
                    className="lead-form__input"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="lead-form__field">
                  <input
                    type="email"
                    className="lead-form__input"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="lead-form__field">
                  <textarea
                    className="lead-form__input lead-form__textarea"
                    placeholder="Tell us about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-gold lead-form__submit">
                  Send Inquiry
                </button>
              </form>
            ) : (
              <div className="lead-form__success">
                <h3>Thank You</h3>
                <p>We'll get back to you within 24 hours.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <div className="lead-form__deco" />
      <div className="lead-form__deco-2" />
    </section>
  );
};

export default LeadForm;
