import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/account/Sidebar';
import ProfileView from '../components/account/ProfileView';
import BookingHistory from '../components/account/BookingHistory';
import SettingsPanel from '../components/account/SettingsPanel';
import { useAuth } from '../context/AuthContext';

const Account = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('profile');

  // Handle incoming state to switch tabs (e.g., from PaymentSuccess)
  useEffect(() => {
    if (location.state && location.state.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!currentUser) {
    return null; // Handled by PrivateRoute
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />

      {/* Header Background */}
      <div className="h-32 bg-slate-900 w-full mt-16 absolute top-0 left-0 z-0"></div>

      <main className="max-w-7xl mx-auto px-4 lg:px-12 pt-24 relative z-10">
        
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-serif text-white">My Account</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <Sidebar 
            user={{ ...currentUser, name: `${currentUser.firstName} ${currentUser.lastName}` }} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onLogout={handleLogout}
          />

          {/* Main Content Area */}
          <div className="w-full lg:w-3/4">
            {activeTab === 'profile' && (
              <ProfileView user={currentUser} />
            )}

            {activeTab === 'bookings' && (
              <BookingHistory />
            )}

            {activeTab === 'settings' && (
              <SettingsPanel />
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default Account;
