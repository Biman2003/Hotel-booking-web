import React from 'react';
import Navbar from '../common/Navbar';
import Footer from '../common/footer';

const MainLayout = ({ children, hideFooter = false }) => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />
      {/* Pages typically handle their own spacing below the navbar */}
      {children}
      {!hideFooter && <Footer />}
    </div>
  );
};

export default MainLayout;
