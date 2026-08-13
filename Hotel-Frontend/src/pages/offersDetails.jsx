import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import { 
  ArrowLeft, Share, Heart, Clock, CheckCircle2, 
  Tag, Info, Gift, Check
} from 'lucide-react';

const OfferDetails = () => {
  const { id } = useParams();

  // Mock data for the offer
  const offer = {
    title: "Romantic Honeymoon Escape",
    subtitle: "A perfect start to your forever.",
    description: "Celebrate your love in unparalleled luxury. Our Romantic Honeymoon Escape package is meticulously designed to provide you and your partner with an unforgettable experience. From the moment you arrive, you will be treated to VIP service, exquisite dining, and romantic touches that will make your honeymoon truly special. Relax, reconnect, and let us take care of every detail.",
    validUntil: "Dec 31, 2026",
    discount: "20% OFF",
    promoCode: "HONEYMOON26",
    image: "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?q=80&w=2070&auto=format&fit=crop",
    inclusions: [
      "Minimum 3-night stay in a luxury suite or villa",
      "Complimentary bottle of chilled champagne upon arrival",
      "Romantic room decoration with rose petals",
      "One private candlelit dinner by the beach",
      "60-minute couples massage at the spa",
      "Daily breakfast in bed or at the restaurant",
      "Late check-out until 2:00 PM (subject to availability)"
    ],
    terms: [
      "Offer is subject to availability at the time of booking.",
      "A minimum stay of 3 nights is required.",
      "Cannot be combined with any other promotions or offers.",
      "Blackout dates may apply.",
      "Must present proof of marriage (within 6 months) upon check-in."
    ]
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 lg:px-20 mt-28">
        {/* Breadcrumb & Actions */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/offers" className="flex items-center space-x-2 text-gray-500 hover:text-[#C19B76] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium">Back to Offers</span>
          </Link>
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 text-gray-700 hover:text-[#C19B76] transition-colors font-medium text-sm">
              <Share size={16} />
              <span>Share</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-700 hover:text-red-500 transition-colors font-medium text-sm">
              <Heart size={16} />
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* Hero Banner */}
        <div className="relative h-[40vh] md:h-[50vh] rounded-3xl overflow-hidden mb-12 shadow-xl">
          <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
            <div className="bg-[#C19B76] text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-md inline-flex items-center space-x-2 mb-4">
              <Tag size={14} />
              <span>{offer.discount}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-2 drop-shadow-md">{offer.title}</h1>
            <p className="text-xl text-gray-200 drop-shadow-sm">{offer.subtitle}</p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column - Details */}
          <div className="w-full lg:w-2/3">
            
            {/* Description */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6">About this Package</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {offer.description}
              </p>
            </section>

            {/* Inclusions */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6 flex items-center">
                <Gift size={24} className="mr-3 text-[#C19B76]" />
                Package Inclusions
              </h2>
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <ul className="space-y-4">
                  {offer.inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle2 size={20} className="text-[#C19B76] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Terms */}
            <section className="mb-12">
              <h2 className="text-xl font-serif text-gray-900 mb-6 flex items-center">
                <Info size={20} className="mr-2 text-gray-400" />
                Terms & Conditions
              </h2>
              <ul className="list-disc list-outside ml-5 space-y-2 text-gray-500 text-sm">
                {offer.terms.map((term, idx) => (
                  <li key={idx} className="pl-1">{term}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Column - Booking Widget */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-32">
              
              <div className="text-center mb-6 pb-6 border-b border-gray-100">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Offer Valid Until</p>
                <div className="flex items-center justify-center space-x-2 text-gray-900 font-serif text-xl">
                  <Clock size={20} className="text-[#C19B76]" />
                  <span>{offer.validUntil}</span>
                </div>
              </div>

              {/* Promo Code Box */}
              <div className="mb-8">
                <p className="text-sm text-gray-600 mb-2 font-medium">Use promo code at checkout:</p>
                <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-4 flex justify-between items-center group cursor-pointer hover:border-[#C19B76] transition-colors">
                  <span className="font-mono text-lg font-bold text-gray-900 tracking-widest">{offer.promoCode}</span>
                  <button className="text-[#C19B76] text-sm font-semibold group-hover:underline">Copy</button>
                </div>
              </div>

              <button className="w-full bg-[#1a1a1a] hover:bg-black text-white py-4 rounded-lg font-bold text-lg transition-all shadow-lg shadow-black/10 mb-4">
                Check Availability
              </button>
              
              <button className="w-full bg-transparent hover:bg-gray-50 text-gray-700 border border-gray-200 py-3.5 rounded-lg font-medium transition-colors mb-2">
                Contact Concierge
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default OfferDetails;
