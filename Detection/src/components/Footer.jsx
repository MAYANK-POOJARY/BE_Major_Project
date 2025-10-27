import React from 'react';
import { Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Brand */}
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Camera className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-semibold text-gray-900">SkinHydra</span>
          </div>

          {/* Disclaimer */}
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-600 max-w-md">
              This tool provides AI-powered insights for educational purposes only. 
              It is not a substitute for professional medical advice.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              © 2024 SkinHydra. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;