import React, { useState, useEffect, useRef } from 'react';
import './Stats.css';

const statsData = [
  { number: 500, suffix: '+', label: 'Projects Delivered' },
  { number: 15, suffix: '+', label: 'Years Experience' },
  { number: 98, suffix: '%', label: 'Client Satisfaction' },
  { number: 25, suffix: '+', label: 'Cities Covered' },
];

const AnimatedNumber = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="stats__number">
      {count}{suffix}
    </span>
  );
};

const Stats = () => {
  return (
    <section className="stats">
      <div className="stats__inner">
        {statsData.map((stat, i) => (
          <div className="stats__item" key={i}>
            <AnimatedNumber target={stat.number} suffix={stat.suffix} />
            <p className="stats__label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
