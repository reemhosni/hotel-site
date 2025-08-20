import React from 'react';
import styles from './About.module.css';
import AnimateOnScroll from '@/components/common/AnimateOnScroll.jsx';

const About = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        <AnimateOnScroll>
          <div className={styles.imageWrapper}>
            {/* UPDATED: Replaced the broken link with a new, stable Unsplash URL. */}
            <img src="src/assets/about.jpg" alt="Luxurious Hotel Lobby" className={styles.image} />
            <div className={styles.experienceBadge}>
              <div className={styles.badgeText}>
                30 YEARS OF BUSINESS HOTEL EXPERIENCE
              </div>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.2}>
          <div className={styles.contentWrapper}>
            <span className={styles.subtitle}>ABOUT FIXYLAND</span>
            <h2 className={styles.title}>World Class Luxury Hotel and Resort Near City</h2>
            <p className={styles.description}>
              There are many variations of passages of Lorem Ipsum available, but the majority
              have suffered alteration in some form, by injected humour, or randomised words
              which don't look even slightly believable.
            </p>
            <ul className={styles.features}>
              <li>24-Hours Emergency Service</li>
              <li>It is a Long Established fact</li>
              <li>Comfortable Atmosphere</li>
              <li>Flexible and Cost-Effective</li>
              <li>Something by accident</li>
              <li>Get Free Consultation Anytime</li>
            </ul>
            <div className={styles.founder}>
              <div className={styles.signature}>Robert L. Robinson</div>
              <div className={styles.founderTitle}>CEO & Founder</div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default About;