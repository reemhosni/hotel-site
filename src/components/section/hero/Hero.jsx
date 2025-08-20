import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
  // Animation variants for the container to orchestrate the children's animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Time delay between each child animating in
        delayChildren: 0.5,   // Initial delay before any children start animating
      },
    },
  };

  // Animation variants for the individual text and button elements
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <motion.div
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants}>
          Book With Best Luxury Hotel
        </motion.h1>
        <motion.p variants={itemVariants}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </motion.p>
        <motion.div variants={itemVariants} className={styles.buttonContainer}>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(239, 175, 31, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className={styles.exploreButton}
          >
            Explore More →
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            className={styles.servicesButton}
          >
            Our Services →
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;