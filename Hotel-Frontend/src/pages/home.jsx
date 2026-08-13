import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/footer';
import Hero from '../components/home/Hero';
import BookingForm from '../components/home/BookingForm';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FeaturedHotels from '../components/home/FeaturedHotels';
import LuxuryRooms from '../components/home/LuxuryRooms';
import Testimonials from '../components/home/Testimonials';
import Gallery from '../components/home/Gallery';
import Newsletter from '../components/home/Newsletter';
import CTA from '../components/home/CTA';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      <Navbar />
      
      <Hero />
      <BookingForm />
      <WhyChooseUs />
      <FeaturedHotels />
      <LuxuryRooms />
      <Testimonials />
      <Gallery />
      <Newsletter />
      <CTA />
      
      <Footer />
    </div>
  );
};

export default Home;
