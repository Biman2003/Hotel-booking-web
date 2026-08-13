import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What time is check-in and check-out?",
      answer: "Check-in time is from 3:00 PM, and check-out time is until 12:00 PM (noon). Early check-in or late check-out is subject to availability and may incur additional charges."
    },
    {
      question: "Do you offer airport shuttle services?",
      answer: "Yes, we offer complimentary luxury airport transfers for guests staying in suites. For other rooms, the service is available at an additional fee. Please contact our concierge to arrange your transfer."
    },
    {
      question: "Is parking available at the hotel?",
      answer: "We offer secure underground valet parking for all guests at $45 per night. Self-parking is not available on the premises."
    },
    {
      question: "Are pets allowed in the hotel?",
      answer: "We are a pet-friendly hotel! We welcome dogs and cats up to 40 lbs. A non-refundable pet fee of $150 per stay applies. Please let us know in advance so we can prepare pet amenities for your room."
    }
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 lg:px-20 mt-24 mb-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-500">Find quick answers to common questions about your stay.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-300"
          >
            <button 
              className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span className="font-semibold text-gray-900">{faq.question}</span>
              <ChevronDown 
                className={`text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                size={20} 
              />
            </button>
            <div 
              className={`px-6 overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 py-4 border-t border-gray-100' : 'max-h-0'}`}
            >
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
