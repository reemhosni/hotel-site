import React from 'react';
import styles from './Services.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';

// Service images from Unsplash
const servicesData = [
  { 
    title: 'Fitness Center', 
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&h=200&fit=crop&crop=center', 
    description: 'State-of-the-art equipment to keep you fit and energized during your stay.',
    alt: 'Modern fitness center with gym equipment'
  },
  { 
    title: 'Jacuzzi', 
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center', 
    description: 'Relax and unwind in our luxurious, temperature-controlled jacuzzis.',
    alt: 'Luxury jacuzzi with warm bubbling water'
  },
  { 
    title: 'Swimming Pool', 
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=200&h=200&fit=crop&crop=center', 
    description: 'A pristine swimming pool for a refreshing dip or a relaxing afternoon.',
    alt: 'Crystal clear swimming pool with lounge chairs'
  },
  { 
    title: 'SPA Treatments', 
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=200&h=200&fit=crop&crop=center', 
    description: 'Indulge in our wide range of spa treatments for ultimate relaxation.',
    alt: 'Spa treatment room with candles and towels'
  },
];

const Services = () => {
  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        {/* Left Column: Text Content */}
        <AnimateOnScroll className={styles.textColumn}>
          <span className={styles.subtitle}>HOTEL SERVICES</span>
          <h2 className={styles.title}>Get The Best Hotel Fixyland Services</h2>
          <p className={styles.description}>
            Nulla vitae ex nunc. Morbi quis purus convallis, fermentum fhoon rhoncus, volutpat design sodales purus.
          </p>
          <button className={styles.viewAllButton}>
            View All
          </button>
        </AnimateOnScroll>

        {/* Right Column: Service Cards Grid */}
        <div className={styles.gridColumn}>
          {servicesData.map((service, index) => (
            <div
              key={index}
              className={styles.serviceCard}
            >
              <div className={styles.imageWrapper}>
                <img 
                  src={service.image} 
                  alt={service.alt}
                  className={styles.serviceImage}
                  loading="lazy"
                />
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
