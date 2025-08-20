import React from 'react';
import { motion } from 'framer-motion';
import styles from './Staff.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';

// UPDATED: Replaced local image paths with permanent Unsplash links
const staffData = [
  { name: 'Michael Dean', role: 'Chef Master', image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80' },
  { name: 'Arnold Taylor', role: 'Room Cleaner', image: 'https://images.unsplash.com/photo-1621592484082-2d05b1290d7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80' },
  { name: 'Jessica Bloom', role: 'Assistant Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80' },
  { name: 'David Chen', role: 'Supervisor', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80' },
];

const Staff = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className={styles.staffSection}>
      <div className={styles.container}>
        <AnimateOnScroll>
          <div className={styles.header}>
            <span className={styles.subtitle}>FIXYLAND STAFF</span>
            <h2 className={styles.title}>Expert Staff Persons</h2>
          </div>
        </AnimateOnScroll>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {staffData.map((member, index) => (
            <motion.div key={index} className={styles.staffCard} variants={itemVariants}>
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} />
              </div>
              <div className={styles.cardInfo}>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Staff;