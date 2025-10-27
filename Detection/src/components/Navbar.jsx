import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Camera className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">SkinHydra</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-8">
            <Link 
              to="/" 
              className={`${
                location.pathname === '/' 
                  ? 'text-blue-600 border-blue-600' 
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              } border-b-2 px-1 py-2 text-sm font-medium transition-colors duration-200`}
            >
              Home
            </Link>
            <Link 
              to="/analyze" 
              className={`${
                location.pathname === '/analyze' 
                  ? 'text-blue-600 border-blue-600' 
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              } border-b-2 px-1 py-2 text-sm font-medium transition-colors duration-200`}
            >
              Analyze
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;