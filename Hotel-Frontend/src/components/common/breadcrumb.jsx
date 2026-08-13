import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = ({ items }) => {
  return (
    <nav className="flex items-center text-sm text-gray-500 py-4 mb-4">
      <Link to="/" className="hover:text-[#C19B76] transition-colors flex items-center">
        <Home size={14} className="mr-1" />
        Home
      </Link>
      
      {items && items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={14} className="mx-2 text-gray-300" />
          {item.link ? (
            <Link to={item.link} className="hover:text-[#C19B76] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-900 font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
