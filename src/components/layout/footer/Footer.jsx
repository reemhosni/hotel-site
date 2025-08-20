import React from 'react';
import PropTypes from 'prop-types'; // Import PropTypes for type checking
import styles from './Footer.module.css';

// A small, reusable component for social media links
const SocialIcon = ({ href, children }) => (
  <a href={href} className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

// PropTypes for SocialIcon
SocialIcon.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};


const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Column 1: About */}
        <div className={styles.aboutColumn}>
          <img src="/images/logo.png" alt="Fixyland Logo" className={styles.logo} />
          <p>Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere.</p>
          <div className={styles.socials}>
            {/* You can replace these with actual icons from a library like react-icons */}
            <SocialIcon href="#facebook">FB</SocialIcon>
            <SocialIcon href="#twitter">TW</SocialIcon>
            <SocialIcon href="#instagram">IG</SocialIcon>
            <SocialIcon href="#behance">BE</SocialIcon>
          </div>
        </div>

        {/* Column 2: Explore Links */}
        <div className={styles.linksColumn}>
          <h4>EXPLORE</h4>
          <ul>
            <li><a href="#about">About Hotel</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#staff">Hotel Staff</a></li>
            <li><a href="#news">Latest News</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className={styles.contactColumn}>
          <h4>CONTACT</h4>
          <p>2611 Selina Park, 16 Devon Isle, Louisiana, USA</p>
          <p>(+1) 987 654 3210</p>
          <p>info@domain.com</p>
        </div>

        {/* Column 4: Newsletter */}
        <div className={styles.newsletterColumn}>
          <h4>NEWSLETTER</h4>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Ex: info@domain.com" required />
            <button type="submit">→</button>
          </form>
          <label className={styles.termsLabel}>
            <input type="checkbox" /> I agree to all terms and policies
          </label>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <p>© Copyright 2025 Fixyland. All Rights Reserved.</p>
        <div className={styles.legalLinks}>
          <a href="#terms">Terms and Conditions</a>
          <span>|</span>
          <a href="#privacy">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;