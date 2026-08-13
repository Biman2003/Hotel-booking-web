import React from 'react';
import { CreditCard, ShieldCheck } from 'lucide-react';

const PaymentForm = ({ formData, handleChange }) => {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-gray-900 flex items-center">
          <span className="bg-[#C19B76] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3 font-sans">2</span>
          Payment Method
        </h2>
        <div className="flex space-x-2">
          <div className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">VISA</div>
          <div className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">MC</div>
          <div className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">AMEX</div>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card *</label>
          <input 
            name="nameOnCard"
            value={formData.nameOnCard}
            onChange={handleChange}
            type="text" 
            className="w-full border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50"
            placeholder="JOHN DOE"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Card Number *</label>
          <div className="relative">
            <input 
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              type="text" 
              className="w-full border border-gray-200 rounded-lg py-3 px-4 pl-11 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50 tracking-widest"
              placeholder="0000 0000 0000 0000"
              maxLength="19"
              required
            />
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <CreditCard size={18} className="text-gray-400" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date *</label>
            <input 
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              type="text" 
              className="w-full border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50"
              placeholder="MM/YY"
              maxLength="5"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CVC / CVV *</label>
            <input 
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              type="text" 
              className="w-full border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all bg-gray-50"
              placeholder="123"
              maxLength="4"
              required
            />
          </div>
        </div>

        <div className="bg-green-50 border border-green-100 rounded-lg p-4 flex items-start space-x-3 mt-4">
          <ShieldCheck size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-green-800">Secure Payment</p>
            <p className="text-xs text-green-700 mt-1">Your payment information is encrypted and securely processed.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
