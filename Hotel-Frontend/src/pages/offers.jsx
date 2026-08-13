import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/footer';
import OfferBanner from '../components/offers/OfferBanner';
import OfferFilter from '../components/offers/OfferFilter';
import OfferCard from '../components/offers/OfferCard';

const offersData = [
  {
    id: 1,
    title: "Romantic Honeymoon Escape",
    subtitle: "A perfect start to your forever.",
    description: "Celebrate your love with a complimentary couples massage, champagne on arrival, and a romantic private dinner by the beach.",
    validUntil: "Dec 31, 2026",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Early Bird Summer Special",
    subtitle: "Plan ahead and save big.",
    description: "Book your summer vacation at least 60 days in advance and enjoy exclusive savings on all suite categories, plus daily breakfast.",
    validUntil: "May 31, 2026",
    discount: "SAVE $150/NIGHT",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Weekend Spa Retreat",
    subtitle: "Rejuvenate your mind and body.",
    description: "Escape for the weekend. Includes a 90-minute signature spa treatment per person, late checkout, and access to all wellness facilities.",
    validUntil: "Ongoing",
    discount: "SPA CREDIT",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Family Adventure Package",
    subtitle: "Fun for the whole family.",
    description: "Kids stay and eat free! Includes complimentary access to the Kids Club, a family excursion, and interconnected rooms upon request.",
    validUntil: "Aug 31, 2026",
    discount: "KIDS GO FREE",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1974&auto=format&fit=crop"
  }
];

const Offers = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      <Navbar />
      
      <OfferBanner />

      <main className="max-w-7xl mx-auto px-4 lg:px-20 mt-16 mb-20">
        <OfferFilter />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {offersData.map(offer => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Offers;
