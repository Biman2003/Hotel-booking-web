import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const CheckoutForm = ({ formData, handleChange, isLoggedIn }) => {
  if (isLoggedIn) {
    return (
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#C19B76]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#C19B76]/10 to-transparent rounded-full -mr-10 -mt-10"></div>
        <div className="flex items-start justify-between relative z-10">
          <div>
            <h2 className="text-2xl font-serif text-gray-900 mb-2 flex items-center">
              <span className="bg-[#059669] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3 font-sans shadow-md">
                <CheckCircle2 size={16} />
              </span>
              Guest Information
            </h2>
            <p className="text-gray-500 text-sm ml-11 mb-4">Using your saved account details for a faster checkout.</p>
            
            <div className="ml-11 bg-gray-50 rounded-xl p-4 border border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Name</p>
                <p className="font-semibold text-gray-900">{formData.firstName} {formData.lastName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Contact</p>
                <p className="font-medium text-gray-900 text-sm">{formData.email}</p>
                <p className="font-medium text-gray-900 text-sm">{formData.phone}</p>
              </div>
            </div>
            
            <div className="ml-11 mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
              <textarea 
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="2" 
                className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-white resize-none text-sm"
                placeholder="E.g., early check-in, dietary requirements..."
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
      <h2 className="text-2xl font-serif text-gray-900 mb-6 flex items-center">
        <span className="bg-[#C19B76] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3 font-sans shadow-sm">1</span>
        Guest Information
      </h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
            <input 
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50"
              placeholder="John"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
            <input 
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50"
              placeholder="Doe"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
            <input 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50"
              placeholder="john@example.com"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Confirmation email will be sent here.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
            <input 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50"
              placeholder="+1 (555) 000-0000"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
          <textarea 
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            rows="3" 
            className="w-full border border-gray-200 rounded-lg p-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50 resize-none"
            placeholder="E.g., early check-in, dietary requirements, anniversary celebration..."
          ></textarea>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
