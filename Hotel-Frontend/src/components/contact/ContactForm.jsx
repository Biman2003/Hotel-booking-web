import React from 'react';

const ContactForm = () => {
  return (
    <div className="w-full">
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
        <h3 className="text-2xl font-serif text-gray-900 mb-6">Send us a Message</h3>
        
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
              <input 
                type="text" 
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C19B76] transition-colors bg-transparent"
                placeholder="John"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
              <input 
                type="text" 
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C19B76] transition-colors bg-transparent"
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C19B76] transition-colors bg-transparent"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input 
                type="tel" 
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C19B76] transition-colors bg-transparent"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <select className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C19B76] transition-colors bg-transparent text-gray-600 cursor-pointer">
              <option>General Inquiry</option>
              <option>Room Reservation</option>
              <option>Event Planning</option>
              <option>Spa Booking</option>
              <option>Feedback</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea 
              rows="4" 
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-transparent resize-none"
              placeholder="How can we help you?"
            ></textarea>
          </div>

          <button 
            type="button" 
            className="w-full bg-[#1a1a1a] hover:bg-black text-white py-4 rounded-lg font-bold transition-all shadow-lg shadow-black/10 mt-4 uppercase tracking-widest text-sm"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
