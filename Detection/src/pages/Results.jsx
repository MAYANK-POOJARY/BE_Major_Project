import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Camera, Download, Share2, Droplets, Shield, Zap, Heart } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { image } = location.state || {};

  // Mock analysis data
  const analysisData = {
    hydrationLevel: 72,
    confidence: 88,
    status: 'Good Hydration Level',
    description: 'Your skin shows healthy hydration patterns with adequate moisture retention.',
    metrics: [
      { name: 'Hydration Level', value: 65, status: 'moderate', ideal: '70-85' },
      { name: 'Skin Barrier', value: 72, status: 'strong', ideal: '70-90' },
      { name: 'Oil Production', value: 30, status: 'low', ideal: '40-60' },
      { name: 'Texture Score', value: 80, status: 'smooth', ideal: '75-95' },
    ],
    recommendations: {
      dailyRoutine: [
        'Apply hydrating serum before moisturizer in AM routine',
        'Use a richer cream 3 times weekly in PM routine',
        'Add weekly hydrating mask to your routine'
      ],
      products: [
        'Hyaluronic Acid Serum for extra hydration',
        'Ceramide-based moisturizer for barrier support',
        'Gentle gel cleanser that maintains moisture'
      ],
      lifestyle: [
        'Increase water intake to 2-2.5L daily',
        'Use humidifier in dry environments',
        'Limit hot showers to under 10 minutes'
      ]
    }
  };

  const getStatusColor = (value) => {
    if (value >= 70) return 'text-green-600';
    if (value >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusText = (value) => {
    if (value >= 70) return 'Excellent';
    if (value >= 50) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Your Skin Hydration Analysis
          </h1>
          <p className="text-gray-600">Based on your selfie analysis</p>
        </div>

        {/* Primary Result Card */}
        <div className="result-card mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Droplets className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">{analysisData.status}</h2>
          </div>
          
          <div className="max-w-md mx-auto mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>0%</span>
              <span>Hydration Level</span>
              <span>100%</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill bg-gradient-to-r from-blue-500 to-green-500" 
                style={{ width: `${analysisData.hydrationLevel}%` }}
              ></div>
            </div>
          </div>
          
          <p className="text-gray-600 mb-2">{analysisData.description}</p>
          <p className="text-sm text-gray-500">Confidence Score: {analysisData.confidence}%</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Image Preview */}
          <div className="result-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Camera className="h-5 w-5 mr-2 text-blue-600" />
              Your Selfie
            </h3>
            {image ? (
              <img 
                src={image} 
                alt="Analyzed selfie" 
                className="rounded-lg w-full max-h-96 object-cover"
              />
            ) : (
              <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                <p className="text-gray-500">No image available</p>
              </div>
            )}
          </div>

          {/* Detailed Metrics */}
          <div className="result-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Zap className="h-5 w-5 mr-2 text-purple-600" />
              Detailed Analysis
            </h3>
            <div className="space-y-4">
              {analysisData.metrics.map((metric, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">{metric.name}</span>
                    <span className={`font-semibold ${getStatusColor(metric.value)}`}>
                      {metric.value}% - {getStatusText(metric.value)}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${metric.value}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Your score: {metric.value}%</span>
                    <span>Ideal range: {metric.ideal}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="result-card mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Heart className="h-5 w-5 mr-2 text-red-600" />
            Personalized Recommendations
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Daily Routine */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Zap className="h-4 w-4 mr-2 text-yellow-600" />
                Daily Routine
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                {analysisData.recommendations.dailyRoutine.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Suggestions */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Droplets className="h-4 w-4 mr-2 text-blue-600" />
                Product Suggestions
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                {analysisData.recommendations.products.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Lifestyle Tips */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Shield className="h-4 w-4 mr-2 text-green-600" />
                Lifestyle Tips
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                {analysisData.recommendations.lifestyle.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button 
            onClick={() => navigate('/analyze')}
            className="primary-button"
          >
            <Camera className="h-4 w-4" />
            Analyze Another Selfie
          </button>
          
          <button className="secondary-button">
            <Download className="h-4 w-4" />
            Save Results
          </button>
          
          <button className="secondary-button">
            <Share2 className="h-4 w-4" />
            Share Report
          </button>
        </div>

        <Disclaimer />
      </div>
    </div>
  );
};

export default Results;