// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/header/Header.jsx';
import Footer from './components/layout/footer/Footer.jsx';
import Hero from './components/section/hero/Hero.jsx';
import BookingForm from './components/section/bookingform/BookingForm.jsx';
import About from './components/section/about/About.jsx';
import Rooms from './components/section/rooms/Rooms.jsx';
import RoomDetail from './components/section/rooms/RoomDetail.jsx';
import Services from './components/section/services/Services.jsx';
import FoodAndDrink from './components/section/foodanddrink/FoodAndDrink.jsx';
import SpecialOffers from './components/section/specialoffers/SpecialOffers.jsx';
import Testimonials from './components/section/testimonials/Testimonials.jsx';
import Staff from './components/section/staff/Staff.jsx';
import News from './components/section/news/News.jsx';
import ThemeToggle from './components/common/themetoggle/ThemeToggle.jsx';
import { ThemeProvider } from '@/context/ThemeContext.jsx';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={
                <>
                  <Hero />
                  <BookingForm />
                  <About />
                  <Rooms />
                  <Services />
                  <FoodAndDrink />
                  <SpecialOffers />
                  <Testimonials />
                  <Staff />
                  <News />
                </>
              } />
              <Route path="/room/:id" element={<RoomDetail />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
