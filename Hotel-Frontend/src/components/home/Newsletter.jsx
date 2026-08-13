import React from 'react';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-5/12 bg-[#C19B76] p-10 flex flex-col justify-center text-white relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <Mail size={40} className="mb-6 text-white/80" />
            <h3 className="text-3xl font-serif mb-2 relative z-10">Stay Updated</h3>
            <p className="text-white/80 relative z-10">Get the latest news and special offers delivered to your inbox.</p>
          </div>
          <div className="w-full md:w-7/12 p-10 flex flex-col justify-center">
            <form className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-[#C19B76] focus:ring-1 focus:ring-[#C19B76] transition-all"
              />
              <button 
                type="button" 
                className="bg-[#1a1a1a] hover:bg-black text-white px-8 py-3 rounded-lg font-bold transition-all whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-4">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
