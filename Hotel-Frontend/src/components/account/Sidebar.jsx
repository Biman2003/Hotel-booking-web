import React from 'react';
import { User, CalendarDays, Settings, LogOut, Crown } from 'lucide-react';

const Sidebar = ({ user, activeTab, setActiveTab, onLogout }) => {
  return (
    <aside className="w-full lg:w-1/4">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* User Quick Info */}
        <div className="p-6 text-center border-b border-gray-100 bg-gradient-to-b from-white to-gray-50">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full border-4 border-white shadow-md mx-auto bg-gray-100 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-[#D4AF37] to-[#C19B76] text-white flex items-center justify-center text-4xl font-serif font-bold uppercase shadow-inner">
                {user?.firstName ? user.firstName.charAt(0) : <User size={32} />}
              </div>
            </div>
          </div>
          <h3 className="text-xl font-serif text-gray-900 font-bold mb-1">{user.name}</h3>
          <div className="flex items-center justify-center space-x-1 text-[#C19B76] font-medium text-sm mb-2">
            <Crown size={14} />
            <span>Member</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col p-4 space-y-1">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-[#C19B76]/10 text-[#C19B76]' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <User size={18} /> <span>My Profile</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'bookings' ? 'bg-[#C19B76]/10 text-[#C19B76]' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <CalendarDays size={18} /> <span>My Bookings</span>
          </button>
          
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-[#C19B76]/10 text-[#C19B76]' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <Settings size={18} /> <span>Settings</span>
          </button>
          
          <div className="border-t border-gray-100 my-2 pt-2">
            <button onClick={onLogout} className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors w-full text-left">
              <LogOut size={18} /> <span>Sign Out</span>
            </button>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
