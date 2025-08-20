import React from 'react';
import { motion } from 'framer-motion';
import styles from './BookingForm.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';

const BookingForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    // In a real application, you would handle the form submission here,
    // like sending data to an API or updating state.
    alert('Checking availability...');
  };

  return (
    <section className={styles.sectionWrapper}>
      <AnimateOnScroll>
        <div className={styles.formContainer}>
          <form className={styles.bookingForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="checkin">Check In</label>
              <input type="date" id="checkin" required />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="checkout">Check Out</label>
              <input type="date" id="checkout" required />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="room">Room</label>
              <select id="room">
                <option value="1">Deluxe Room</option>
                <option value="2">Junior Suite</option>
                <option value="3">Family Room</option>
                <option value="4">Single Room</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="adults">Adults</label>
              <select id="adults" defaultValue="2">
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4 Adults</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="children">Children</label>
              <select id="children" defaultValue="0">
                <option value="0">0 Children</option>
                <option value="1">1 Child</option>
                <option value="2">2 Children</option>
                <option value="3">3 Children</option>
              </select>
            </div>

            <motion.button
              type="submit"
              className={styles.submitButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Check Now
            </motion.button>
          </form>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default BookingForm;