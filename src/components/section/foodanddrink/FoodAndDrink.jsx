import React from 'react';
import { motion } from 'framer-motion';
import styles from './FoodAndDrink.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';

const FeatureItem = ({ title, description }) => (
  <div className={styles.featureItem}>
    <div className={styles.featureIcon}>✓</div>
    <div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  </div>
);

const FoodAndDrink = () => {
  return (
    <section className={styles.foodSection}>
      <div className={styles.container}>
        {/* Left Column: Text Content */}
        <AnimateOnScroll className={styles.textColumn}>
          <span className={styles.subtitle}>FOOD & DRINK</span>
          <h2 className={styles.title}>Quality Food And Drink Your Trip Are Enjoyable</h2>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean ac tortor at tellus feugiat congue. In hac habitasse platea dictumst.
          </p>
          <div className={styles.features}>
            <FeatureItem
              title="Free Breakfast, Tea & Coffee"
              description="All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary."
            />
            <FeatureItem
              title="Quality Foods & Drink"
              description="It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures."
            />
            <FeatureItem
              title="Restaurant & Bar"
              description="The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc."
            />
          </div>
          <motion.button
            className={styles.ctaButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More Hotel →
          </motion.button>
        </AnimateOnScroll>

        {/* Right Column: Image Collage - UPDATED with specific images */}
        <div className={styles.imageColumn}>
          <AnimateOnScroll delay={0.2} className={styles.imageWrapper1}>
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80" alt="Dining plate" />
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.4} className={styles.imageWrapper2}>
            <img src="https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80" alt="Freshly squeezed juice" />
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.6} className={styles.imageWrapper3}>
            <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80" alt="Buffet table" />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default FoodAndDrink;