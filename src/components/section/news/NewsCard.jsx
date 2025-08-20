import React from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import styles from './NewsCard.module.css';

const NewsCard = ({ image, category, date, author, title, excerpt }) => {
  return (
    <motion.div
      className={styles.card}
      whileHover={{ y: -8, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
        <span className={styles.category}>{category}</span>
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{date}</span> | <span>{author}</span>
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.excerpt}>{excerpt}</p>
        <a href="#read-more" className={styles.readMoreButton}>
          Read More →
        </a>
      </div>
    </motion.div>
  );
};

// PropTypes are important for type-checking in JavaScript projects
NewsCard.propTypes = {
  image: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  excerpt: PropTypes.string.isRequired,
};

export default NewsCard;