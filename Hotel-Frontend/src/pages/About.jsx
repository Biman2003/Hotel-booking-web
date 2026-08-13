import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/footer';
import OurStory from '../components/about/OurStory';
import Stats from '../components/about/Stats';
import Mission from '../components/about/Mission';
import Team from '../components/about/Team';
import Sustainability from '../components/about/Sustainability';
import { Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] w-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1542314831-c6a4d27ce66f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed before:content-[''] before:absolute before:inset-0 before:bg-black/50">
        <div className="relative z-10 text-center px-4 mt-20">
          <p className="text-[#D4AF37] tracking-[0.2em] font-bold text-sm uppercase mb-4">Discover Our Heritage</p>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-lg">
            A Legacy of Excellence
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto font-light">
            Redefining luxury hospitality since 1998.
          </p>
        </div>
      </section>

      <OurStory />
      <Stats />
      <Mission />
      <Team />
      <Sustainability />

      {/* Accolades */}
      <section className="bg-[#1a1a1a] py-20 text-center">
        <div className="max-w-5xl mx-auto px-4">
          <Award size={48} className="text-[#D4AF37] mx-auto mb-6" />
          <h2 className="text-3xl font-serif text-white mb-10">Global Recognition</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
            <div className="text-gray-300">
              <p className="font-bold text-white mb-1">Forbes Travel Guide</p>
              <p className="text-sm">5-Star Rating 2026</p>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/20"></div>
            <div className="text-gray-300">
              <p className="font-bold text-white mb-1">Condé Nast Traveler</p>
              <p className="text-sm">Gold List 2025</p>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/20"></div>
            <div className="text-gray-300">
              <p className="font-bold text-white mb-1">Travel + Leisure</p>
              <p className="text-sm">Top 10 Resorts</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
