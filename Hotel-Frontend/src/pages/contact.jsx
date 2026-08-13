import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/footer';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';
import Map from '../components/contact/Map';
import FAQ from '../components/contact/FAQ';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] w-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1780&auto=format&fit=crop')] bg-cover bg-center before:content-[''] before:absolute before:inset-0 before:bg-black/50">
        <div className="relative z-10 text-center px-4 mt-16">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 drop-shadow-lg">
            Contact Us
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto font-light">
            We are here to assist you with any inquiries or requests.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 lg:px-20 mt-16">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-5/12">
            <ContactInfo />
          </div>
          <div className="w-full lg:w-7/12">
            <ContactForm />
          </div>
        </div>
      </main>

      <Map />
      <FAQ />

      <Footer />
    </div>
  );
};

export default Contact;
