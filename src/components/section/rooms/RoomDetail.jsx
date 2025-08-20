import React from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './RoomDetail.module.css';
import AnimateOnScroll from '../../common/AnimateOnScroll';

// Extended room data with more details
const roomDetailsData = {
  1: {
    id: 1,
    title: 'Deluxe Rooms',
    price: 400,
    imageUrl: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    ],
    guestCount: 2,
    bedCount: 2,
    bathCount: 1,
    size: '45 m²',
    description: 'Experience unparalleled comfort in our Deluxe Rooms, where modern elegance meets breathtaking city views. Each room is thoughtfully designed with floor-to-ceiling windows that frame the urban landscape, creating an atmosphere of sophisticated tranquility.',
    longDescription: 'Our Deluxe Rooms offer the perfect blend of luxury and functionality. Wake up to stunning city views through expansive windows, and unwind in the evening with premium amenities at your fingertips. The room features a plush king-size bed with Egyptian cotton linens, a spacious work desk with ergonomic seating, and a marble bathroom with rainfall shower and luxury toiletries.',
    amenities: [
      'Complimentary Wi-Fi',
      'Air Conditioning',
      'Flat-screen TV',
      'Mini Bar',
      'Coffee & Tea Maker',
      'In-room Safe',
      'Work Desk',
      'Rainfall Shower',
      'Luxury Toiletries',
      'Bathrobes & Slippers',
      '24-hour Room Service',
      'Daily Housekeeping'
    ],
    services: [
      'Concierge Service',
      'Airport Shuttle',
      'Laundry Service',
      'Wake-up Service',
      'Newspaper Delivery',
      'Currency Exchange'
    ],
    location: 'Floors 5-12, City View',
    bedType: '1 King Bed or 2 Twin Beds',
    view: 'City Skyline',
    checkIn: '3:00 PM',
    checkOut: '12:00 PM',
    cancellation: 'Free cancellation up to 24 hours before arrival'
  },
  2: {
    id: 2,
    title: 'Junior Suite',
    price: 600,
    imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    ],
    guestCount: 2,
    bedCount: 2,
    bathCount: 1,
    size: '65 m²',
    description: 'Indulge in the extra space and luxury of our Junior Suite, featuring a separate living area and premium amenities throughout. Perfect for extended stays or special occasions.',
    longDescription: 'The Junior Suite redefines luxury accommodation with its generous 65 square meters of elegantly appointed space. The suite features a separate living area with plush seating, perfect for entertaining or relaxation. The bedroom boasts a king-size bed with premium mattress and luxury linens, while the marble bathroom offers both a deep soaking tub and separate rainfall shower.',
    amenities: [
      'All Deluxe Room amenities plus:',
      'Separate Living Area',
      'Sofa Bed',
      'Dining Table',
      'Premium Sound System',
      'Espresso Machine',
      'Bathrobes & Slippers',
      'Luxury Bath Amenities',
      'Evening Turndown Service',
      'Priority Restaurant Reservations'
    ],
    services: [
      'Personal Concierge',
      'Priority Check-in/Check-out',
      'Complimentary Airport Transfer',
      'Daily Fresh Flowers',
      'Pillow Menu',
      'Shoeshine Service'
    ],
    location: 'Floors 10-15, Premium View',
    bedType: '1 King Bed',
    view: 'Premium City View',
    checkIn: '2:00 PM',
    checkOut: '12:00 PM',
    cancellation: 'Free cancellation up to 48 hours before arrival'
  },
  3: {
    id: 3,
    title: 'Family Room',
    price: 800,
    imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    ],
    guestCount: 4,
    bedCount: 3,
    bathCount: 2,
    size: '85 m²',
    description: 'Spacious and comfortable, our Family Rooms are designed with families in mind. Featuring separate sleeping areas for parents and children, plus all the amenities needed for a stress-free family vacation.',
    longDescription: 'Our Family Rooms provide the perfect home away from home for families traveling with children. The spacious 85 square meter layout includes a master bedroom with king-size bed, a separate children\'s room with twin beds, and a comfortable living area where the whole family can gather. Two full bathrooms ensure everyone has plenty of space and privacy.',
    amenities: [
      'All Junior Suite amenities plus:',
      'Separate Children\'s Room',
      'Cribs Available Upon Request',
      'Children\'s Amenities',
      'Family-friendly Dining Options',
      'Microwave',
      'Refrigerator',
      'Bathtub with Toys',
      'Child-proofing Available',
      'Family Game Console',
      'Children\'s TV Channels'
    ],
    services: [
      'Family Concierge',
      'Babysitting Services',
      'Children\'s Menu',
      'Kids Club Access',
      'Family Activity Planning',
      'Stroller Rental'
    ],
    location: 'Family Floor, Quiet Zone',
    bedType: '1 King + 2 Twin Beds',
    view: 'Garden or Pool View',
    checkIn: '3:00 PM',
    checkOut: '12:00 PM',
    cancellation: 'Free cancellation up to 72 hours before arrival'
  },
  4: {
    id: 4,
    title: 'Single Room',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    ],
    guestCount: 1,
    bedCount: 1,
    bathCount: 1,
    size: '28 m²',
    description: 'Perfectly designed for the solo traveler, our Single Room offers all the luxury amenities in a compact, efficient space. Ideal for business trips or solo adventures.',
    longDescription: 'Our Single Rooms prove that luxury doesn\'t require excess space. Every inch of the 28 square meters is thoughtfully designed to maximize comfort and functionality. The room features a comfortable queen-size bed, a compact work station with ergonomic chair, and a well-appointed bathroom with luxury amenities. Perfect for solo business travelers or independent explorers.',
    amenities: [
      'Complimentary Wi-Fi',
      'Air Conditioning',
      'Flat-screen TV',
      'Mini Bar',
      'Coffee & Tea Maker',
      'In-room Safe',
      'Compact Work Desk',
      'Rainfall Shower',
      'Luxury Toiletries',
      'Bathrobe & Slippers',
      '24-hour Room Service',
      'Daily Housekeeping'
    ],
    services: [
      'Express Check-in/Check-out',
      'Laundry Service',
      'Wake-up Service',
      'Business Center Access',
      'Airport Shuttle (surcharge)'
    ],
    location: 'Floors 2-4, Efficient Layout',
    bedType: '1 Queen Bed',
    view: 'City or Courtyard View',
    checkIn: '3:00 PM',
    checkOut: '12:00 PM',
    cancellation: 'Free cancellation up to 24 hours before arrival'
  }
};

const RoomDetail = () => {
  const { id } = useParams();
  const room = roomDetailsData[id];

  if (!room) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>Room Not Found</h2>
          <p>The room you're looking for doesn't exist.</p>
          <Link to="/" className={styles.backButton}>Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.roomDetail}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <img src={room.imageUrl} alt={room.title} />
          <div className={styles.heroOverlay}>
            <div className={styles.container}>
              <AnimateOnScroll>
                <h1 className={styles.title}>{room.title}</h1>
                <p className={styles.subtitle}>Luxury Accommodation</p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainContent}>
        <div className={styles.container}>
          <div className={styles.contentGrid}>
            {/* Left Column - Images */}
            <div className={styles.imageSection}>
              <div className={styles.mainImage}>
                <img src={room.imageUrl} alt={room.title} />
              </div>
              <div className={styles.gallery}>
                {room.gallery.map((img, index) => (
                  <div key={index} className={styles.galleryItem}>
                    <img src={img} alt={`${room.title} view ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Details */}
            <div className={styles.detailsSection}>
              <AnimateOnScroll>
                <div className={styles.priceCard}>
                  <div className={styles.price}>
                    ${room.price}<span>/night</span>
                  </div>
                  <button className={styles.bookButton}>Book Now</button>
                </div>

                <div className={styles.roomInfo}>
                  <h2>Room Overview</h2>
                  <p>{room.longDescription}</p>
                  
                  <div className={styles.specs}>
                    <div className={styles.specItem}>
                      <span className={styles.label}>Size:</span>
                      <span className={styles.value}>{room.size}</span>
                    </div>
                    <div className={styles.specItem}>
                      <span className={styles.label}>Guests:</span>
                      <span className={styles.value}>{room.guestCount} Guest{room.guestCount > 1 ? 's' : ''}</span>
                    </div>
                    <div className={styles.specItem}>
                      <span className={styles.label}>Beds:</span>
                      <span className={styles.value}>{room.bedCount} Bed{room.bedCount > 1 ? 's' : ''}</span>
                    </div>
                    <div className={styles.specItem}>
                      <span className={styles.label}>Bathrooms:</span>
                      <span className={styles.value}>{room.bathCount} Bath{room.bathCount > 1 ? 's' : ''}</span>
                    </div>
                    <div className={styles.specItem}>
                      <span className={styles.label}>View:</span>
                      <span className={styles.value}>{room.view}</span>
                    </div>
                    <div className={styles.specItem}>
                      <span className={styles.label}>Location:</span>
                      <span className={styles.value}>{room.location}</span>
                    </div>
                  </div>

                  <div className={styles.amenities}>
                    <h3>Amenities</h3>
                    <ul>
                      {room.amenities.map((amenity, index) => (
                        <li key={index}>{amenity}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.services}>
                    <h3>Services</h3>
                    <ul>
                      {room.services.map((service, index) => (
                        <li key={index}>{service}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.policies}>
                    <h3>Policies</h3>
                    <div className={styles.policyItem}>
                      <span className={styles.label}>Check-in:</span>
                      <span className={styles.value}>{room.checkIn}</span>
                    </div>
                    <div className={styles.policyItem}>
                      <span className={styles.label}>Check-out:</span>
                      <span className={styles.value}>{room.checkOut}</span>
                    </div>
                    <div className={styles.policyItem}>
                      <span className={styles.label}>Cancellation:</span>
                      <span className={styles.value}>{room.cancellation}</span>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Back Button */}
      <div className={styles.backSection}>
        <div className={styles.container}>
          <Link to="/" className={styles.backButton}>← Back to Rooms</Link>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
