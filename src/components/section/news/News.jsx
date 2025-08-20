import React from 'react';
import styles from './News.module.css';
import NewsCard from './NewsCard';
import AnimateOnScroll from '../../common/AnimateOnScroll.jsx';

// UPDATED: Fixed the 2nd card image with a working Unsplash URL
const newsData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    category: 'Hotel',
    date: 'January 16, 2024',
    author: 'Admin',
    title: 'Most Expensive Hotel Rooms In New York',
    excerpt: 'Perspiciatis omniste volupta ditae accusan bume doloremque laudantium, totam aperiam eaque ipsa quae ab illo.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    category: 'Room',
    date: 'January 15, 2024',
    author: 'Admin',
    title: 'Our New Miami Beach Hotel Is Open',
    excerpt: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80',
    category: 'Resort',
    date: 'January 14, 2024',
    author: 'Admin',
    title: 'Guests Offers Exclusive Facilities To Services',
    excerpt: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid.',
  },
];

const News = () => {
  return (
    <section className={styles.newsSection}>
      <div className={styles.container}>
        <AnimateOnScroll>
          <div className={styles.header}>
            <span className={styles.subtitle}>HOTEL NEWS</span>
            <h2 className={styles.title}>Get More Updates From Fixyland</h2>
          </div>
        </AnimateOnScroll>

        <div className={styles.grid}>
          {newsData.map((item, index) => (
            <AnimateOnScroll key={item.id} delay={index * 0.15}>
              <NewsCard
                image={item.image}
                category={item.category}
                date={item.date}
                author={item.author}
                title={item.title}
                excerpt={item.excerpt}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
