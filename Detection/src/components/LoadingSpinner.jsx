import React from 'react';

const LoadingSpinner = ({ message = "Analyzing your skin..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p className="text-gray-600 text-center">{message}</p>
      <div className="text-sm text-gray-500">
        This may take a few seconds...
      </div>
    </div>
  );
};

export default LoadingSpinner;