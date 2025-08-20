import React from 'react';
import { motion } from 'framer-motion';
import styles from './SpecialOffers.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';

const SpecialOffers = () => {
  return (
    <section className={styles.offersSection}>
      <div className={styles.container}>
        <AnimateOnScroll>
          <div className={styles.header}>
            <span className={styles.subtitle}>SPECIAL OFFERS</span>
            <h2 className={styles.title}>Special Discount for Hotel & Resort Booking</h2>
          </div>
        </AnimateOnScroll>

        <div className={styles.grid}>
          {/* Offer Card 1 - UPDATED with specific image */}
          <AnimateOnScroll>
            <div
              className={styles.offerCard}
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80')` }}
            >
              <div className={styles.offerContent}>
                <span className={styles.discountBadge}>30% OFF</span>
                <h3>Get 30% Off on Hotel Booking</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Now →
                </motion.button>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Offer Card 2 - UPDATED with specific image */}
          <AnimateOnScroll delay={0.2}>
            <div
              className={styles.offerCard}
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80')` }}
            >
              <div className={styles.offerContent}>
                <span className={styles.discountBadge}>35% OFF</span>
                <h3>Get 35% Off on Resort Booking</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Now →
                </motion.button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;