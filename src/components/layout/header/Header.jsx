import React from 'react';
import { motion } from 'framer-motion';
import styles from './Header.module.css';
import ThemeToggle from '@/components/common/themetoggle/ThemeToggle.jsx'; 
const Header = () => {
  return (
    <>
      <div className={styles.topBar}>
        <div className={styles.topBarContent}>
          <span>2611 Selina Park, 16 Devon Isle, USA</span>
          <div>
            <span>info@domain.com</span>
            <span className={styles.separator}>|</span>
            <span>(+1) 987 654 3210</span>
          </div>
        </div>
      </div>
      <motion.header
        className={styles.header}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <nav className={styles.nav}>
          <a href="#home" className={styles.logoContainer}>
            <h1 className={styles.logoText}>Fixyland</h1>
          </a>
          <ul className={styles.navLinks}>
            <li><a href="#home">Home</a></li>
            <li><a href="#pages">Pages</a></li>
            <li><a href="#rooms">Rooms & Suites</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className={styles.actions}>
            <motion.button
              className={styles.iconButton}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Search"
            >
              🔍
            </motion.button>
            <ThemeToggle />
            <motion.button
              className={styles.iconButton + ' ' + styles.menuButton}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Menu"
            >
              ☰
            </motion.button>
            <motion.button
              className={styles.bookingButton}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('booking-form')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
            >
              Book Your Stay
            </motion.button>
          </div>
        </nav>
      </motion.header>
    </>
  );
};

export default Header;