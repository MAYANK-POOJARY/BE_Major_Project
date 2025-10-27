import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, CheckCircle, XCircle } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import Disclaimer from '../components/Disclaimer';

const Analyze = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleImageUpload = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleImageUpload(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleImageUpload(file);
  };

  const handleAnalyze = () => {
    if (!selectedImage) return;
    
    setIsLoading(true);
    
    // Simulate API call - after 3 seconds, navigate to results
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to results page with the image data
      navigate('/results', { state: { image: selectedImage } });
    }, 3000);
  };

  const handleRetake = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Upload Your Selfie</h1>
          <p className="text-gray-600">For accurate results, please follow the guidelines below</p>
        </div>

        {/* Upload Zone */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          {!selectedImage ? (
            <div
              className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-700 mb-2">
                Drag & drop your selfie here
              </p>
              <p className="text-gray-500 mb-4">or click to browse</p>
              <button className="secondary-button inline-flex items-center space-x-2">
                <Camera className="h-4 w-4" />
                <span>Take with Camera</span>
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileInput}
                accept="image/*"
                className="hidden"
              />
            </div>
          ) : (
            <div className="text-center">
              <div className="max-w-md mx-auto mb-6">
                <img
                  src={selectedImage}
                  alt="Preview"
                  className="rounded-lg shadow-md mx-auto max-h-96 object-cover"
                />
              </div>
              <div className="flex justify-center space-x-4">
                <button onClick={handleRetake} className="secondary-button">
                  Retake Photo
                </button>
                <button onClick={handleAnalyze} className="primary-button">
                  Analyze Now
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Guidelines */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">For Best Results</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-medium text-green-600 mb-4 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                Do's
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Good, even natural lighting</li>
                <li>• Clean, makeup-free skin</li>
                <li>• Face the camera directly</li>
                <li>• Clear focus on skin</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-red-600 mb-4 flex items-center">
                <XCircle className="h-5 w-5 mr-2" />
                Don'ts
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Harsh shadows or backlight</li>
                <li>• Makeup or filters</li>
                <li>• Blurry or dark images</li>
                <li>• Angled or distorted faces</li>
              </ul>
            </div>
          </div>
        </div>

        <Disclaimer />
      </div>
    </div>
  );
};

export default Analyze;