// src/components/section/rooms/RoomCard.jsx

import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import styles from './RoomCard.module.css';

const RoomCard = ({ id, imageUrl, price, title, guestCount, bedCount, bathCount, description }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imageUrl} alt={title} className={styles.image} />
        <div className={styles.priceOverlay}>
          ${price}<span className={styles.perNight}>/NIGHT</span>
        </div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.footer}>
          <div className={styles.details}>
            <span>{guestCount} Guest{guestCount > 1 ? 's' : ''}</span>
            <span>{bedCount} Bed{bedCount > 1 ? 's' : ''}</span>
            <span>{bathCount} Bath{bathCount > 1 ? 's' : ''}</span>
          </div>
          <Link 
            to={`/room/${id}`} 
            className={styles.readMoreLink} 
            aria-label={`Read more about ${title}`}
          >
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
};

// Good practice: define the expected props
RoomCard.propTypes = {
  id: PropTypes.number.isRequired,
  imageUrl: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  guestCount: PropTypes.number.isRequired,
  bedCount: PropTypes.number.isRequired,
  bathCount: PropTypes.number.isRequired,
  description: PropTypes.string.isRequired,
};

export default RoomCard;
