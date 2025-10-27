import React from 'react';
import { AlertCircle } from 'lucide-react';

const Disclaimer = () => {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 my-6">
      <div className="flex items-start space-x-3">
        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
        <div className="text-sm text-yellow-800">
          <p className="font-medium">Important Disclaimer</p>
          <p className="mt-1">
            This AI-powered tool is for informational purposes only and is not a substitute 
            for professional medical advice, diagnosis, or treatment. Always seek the advice 
            of your dermatologist or other qualified health provider with any questions you 
            may have regarding a medical condition.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;