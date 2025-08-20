import React from 'react';
import styles from './Testimonials.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';

const Testimonials = () => {
  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        {/* Left Column: Image Collage - Fixed with new reliable images */}
        <AnimateOnScroll className={styles.imageColumn}>
          <div className={styles.imageWrapperLarge}>
            <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=600&fit=crop&crop=center" alt="Luxury Hotel Interior" />
          </div>
          <div className={styles.imageWrapperSmall}>
            <img src="https://images.unsplash.com/photo-1549294413-26f195200c16?w=300&h=300&fit=crop&crop=center" alt="Poolside Gathering" />
          </div>
        </AnimateOnScroll>

        {/* Right Column: Text Content */}
        <AnimateOnScroll className={styles.textColumn} delay={0.2}>
          <span className={styles.subtitle}>TESTIMONIAL</span>
          <h2 className={styles.title}>Amazing Feedback Say About Services</h2>

          <div className={styles.testimonialCard}>
            <div className={styles.rating}>
              {'★★★★★'.split('').map((star, index) => <span key={index}>{star}</span>)}
            </div>
            <p className={styles.quote}>
              "Special treat to dine, it was wow experience food was really delicious! Outstanding dinner made by Master chef, food experience was unforgettable!"
            </p>
            <div className={styles.author}>
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face" alt="Bella Andrew" className={styles.avatar} />
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>Bella Andrew</span>
                <span className={styles.authorTitle}>Customer</span>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Testimonials;
