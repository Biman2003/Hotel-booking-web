import React from 'react';

const SectionTitle = ({ title, subtitle, centered = true }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <span className="text-[#C19B76] font-bold text-sm tracking-widest uppercase mb-3 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-6 relative inline-block">
        {title}
        {centered && (
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-[#C19B76]"></div>
        )}
      </h2>
      {!centered && (
        <div className="w-16 h-0.5 bg-[#C19B76] mt-4"></div>
      )}
    </div>
  );
};

export default SectionTitle;
