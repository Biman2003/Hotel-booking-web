import React from 'react';
import Navbar from '../common/Navbar';
import Footer from '../common/footer';
import Sidebar from '../account/Sidebar';

const AccountLayout = ({ children, user, activeTab, setActiveTab }) => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />

      {/* Header Background */}
      <div className="h-48 bg-slate-900 w-full mt-16 absolute top-0 left-0 z-0"></div>

      <main className="max-w-7xl mx-auto px-4 lg:px-20 pt-32 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          <Sidebar user={user} activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Main Content Area */}
          <div className="w-full lg:w-3/4 mb-20">
            {children}
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AccountLayout;
