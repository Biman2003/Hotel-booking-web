import React from 'react';
import { BadgeCheck, BedDouble, Headphones, Wifi, Car, Flower2 } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <BadgeCheck size={36} className="text-[#C19B76] mb-1" />,
      title: "Best Price Guarantee",
      description: "Get the best price for your stay"
    },
    {
      icon: <BedDouble size={36} className="text-[#C19B76] mb-1" />,
      title: "Luxury Rooms",
      description: "Elegantly designed for comfort"
    },
    {
      icon: <Headphones size={36} className="text-[#C19B76] mb-1" />,
      title: "24/7 Support",
      description: "We're here anytime you need us"
    },
    {
      icon: <Wifi size={36} className="text-[#C19B76] mb-1" />,
      title: "Free WiFi",
      description: "Stay connected always"
    },
    {
      icon: <Car size={36} className="text-[#C19B76] mb-1" />,
      title: "Airport Pickup",
      description: "Comfortable and reliable transfers"
    },
    {
      icon: <Flower2 size={36} className="text-[#C19B76] mb-1" />,
      title: "Spa & Wellness",
      description: "Relax and rejuvenate your senses"
    }
  ];

  return (
    <section className="bg-[#FDFBF7] border-b border-gray-100 pt-32 pb-16 px-4 lg:px-20 relative z-10">
      <div className="max-w-7xl mx-auto flex overflow-x-auto lg:overflow-visible no-scrollbar pb-4 lg:pb-0 gap-8 justify-between">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-x-4 min-w-[200px]">
            <div className="flex-shrink-0 flex items-center justify-center">
              {feature.icon}
            </div>
            <div className="flex flex-col">
              <h3 className="text-[13px] font-serif text-gray-900 font-bold tracking-wide">{feature.title}</h3>
              <p className="text-[11px] text-gray-500 leading-tight max-w-[140px] mt-0.5">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;
