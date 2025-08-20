import React from 'react';
import styles from './Rooms.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';
import RoomCard from './RoomCard.jsx';

const roomData = [
  { id: 1, imageUrl: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80', price: 400, title: 'Deluxe Rooms', guestCount: 2, bedCount: 2, bathCount: 1, description: 'A spacious room with a beautiful city view, perfect for couples and business travelers.' },
  { id: 2, imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80', price: 600, title: 'Junior Suite', guestCount: 2, bedCount: 2, bathCount: 1, description: 'Experience luxury with a separate living area and premium amenities in our Junior Suite.' },
  { id: 3, imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80', price: 800, title: 'Family Room', guestCount: 4, bedCount: 3, bathCount: 2, description: 'Comfortable and spacious, our Family Rooms are ideal for those traveling with children.' },
  { id: 4, imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80', price: 250, title: 'Single Room', guestCount: 1, bedCount: 1, bathCount: 1, description: 'A cozy and modern room designed for the solo traveler seeking comfort and convenience.' },
];

const Rooms = () => {
  return (
    <section className={styles.roomsSection}>
      <div className={styles.container}>
        <AnimateOnScroll>
          <div className={styles.header}>
            <span className={styles.subtitle}>ROOM TYPE</span>
            <h2 className={styles.title}>The Best Luxury Rooms And Suites</h2>
          </div>
        </AnimateOnScroll>

        <div className={styles.grid}>
          {roomData.map(room => (
            <div key={room.id}>
              <RoomCard {...room} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
