import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import { CheckCircle, ArrowRight, CalendarDays, Download } from 'lucide-react';

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans flex flex-col">
      <Navbar />
      
      {/* Header Background */}
      <div className="h-20 bg-slate-900 w-full mt-16 absolute top-0 left-0 z-0"></div>

      <div className="flex-grow flex items-center justify-center relative z-10 px-4 mt-20 py-12">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 max-w-2xl w-full overflow-hidden text-center">
          
          {/* Top Success Banner */}
          <div className="bg-green-50 py-10 px-6 border-b border-green-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-sm">
              <CheckCircle size={40} />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif text-gray-900 mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600 text-lg">Thank you for choosing Luxe Hotel.</p>
          </div>

          {/* Details Section */}
          <div className="p-8 md:p-12">
            <p className="text-gray-600 mb-8 leading-relaxed">
              Your reservation has been successfully processed. We have sent a detailed confirmation email with your itinerary to <span className="font-bold text-gray-900">john@example.com</span>.
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-10 border border-gray-100 text-left flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Booking Reference</p>
                <p className="text-2xl font-serif text-[#C19B76] font-bold">#BKG-847291</p>
              </div>
              <button className="text-gray-500 hover:text-[#C19B76] transition-colors p-2" title="Download Receipt">
                <Download size={24} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/account"
                state={{ activeTab: 'bookings' }}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-[#C19B76] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E5C158] text-slate-900 px-8 py-3.5 rounded-lg font-bold transition-all shadow-lg shadow-[#D4AF37]/20"
              >
                <CalendarDays size={18} />
                <span>View My Bookings</span>
              </Link>
              
              <Link 
                to="/" 
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white text-gray-700 hover:text-gray-900 px-8 py-3.5 rounded-lg font-bold transition-all border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              >
                <span>Return to Home</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
