import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PortfolioProfile() {
  const [activeTab, setActiveTab] = useState('About Me');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const tabs = ['About Me', 'Experiences', 'Recommended'];
  
  const tabContent = {
    'About Me': "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...",
    'Experiences': "Throughout my career at Salesforce, I've had the opportunity to work with amazing clients and close significant deals. I specialize in enterprise solutions and have helped numerous Fortune 500 companies transform their sales processes.\n\nMy approach focuses on understanding client needs deeply and building long-term relationships rather than just closing quick deals.",
    'Recommended': "I highly recommend checking out the Salesforce Trailhead platform for anyone looking to upskill in CRM and sales automation. Additionally, books like 'The Challenger Sale' and 'SPIN Selling' have been instrumental in shaping my sales philosophy.\n\nFor work-life balance, I'm a big advocate of time-blocking and setting clear boundaries to spend quality time with family."
  };
  
  // Generate placeholder images
  const galleryImages = [
  '/images/gallery1.jpg',
  '/images/gallery2.jpg',
  '/images/gallery3.jpg'
];
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left side - Empty but responsive */}
        <div className="hidden lg:block"></div>
        
        {/* Right side - Widgets */}
        <div className="space-y-6">
          {/* Profile Widget */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            {/* Help Icon */}
            <div className="px-6 pt-6 pb-4">
              <button className="w-8 h-8 rounded-full bg-gray-700/50 flex items-center justify-center text-gray-400 hover:bg-gray-700 transition-colors">
                <span className="text-sm font-semibold">?</span>
              </button>
            </div>
            
            {/* Tabs */}
            <div className="px-6 pb-6">
              <div className="bg-gray-900 rounded-full p-1.5 inline-flex gap-1">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${
                      activeTab === tab
                        ? 'bg-gray-800 text-white shadow-lg'
                        : 'text-gray-400 hover:text-gray-300'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Content */}
            <div className="px-6 pb-8">
              <div className="bg-gray-900/50 rounded-2xl p-6 min-h-[200px]">
                <p className="text-gray-300 text-base leading-relaxed whitespace-pre-line">
                  {tabContent[activeTab]}
                </p>
              </div>
            </div>
          </div>
          
          {/* Gallery Widget */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            {/* Help Icon */}
            <div className="px-6 pt-6 pb-4">
              <button className="w-8 h-8 rounded-full bg-gray-700/50 flex items-center justify-center text-gray-400 hover:bg-gray-700 transition-colors">
                <span className="text-sm font-semibold">?</span>
              </button>
            </div>
            
            {/* Gallery Header */}
            <div className="px-6 pb-6 flex items-center justify-between">
              <div className="bg-gray-900 rounded-full px-8 py-3">
                <span className="text-white font-medium">Gallery</span>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="px-6 py-3 bg-gray-900/80 hover:bg-gray-900 rounded-full text-white text-sm font-medium shadow-lg transition-colors flex items-center gap-2">
                  <span className="text-lg">+</span> ADD IMAGE
                </button>
                
                <div className="flex gap-2">
                  <button
                    onClick={prevImage}
                    className="w-12 h-12 rounded-full bg-gray-700/50 hover:bg-gray-700 flex items-center justify-center text-gray-300 transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="w-12 h-12 rounded-full bg-gray-700/50 hover:bg-gray-700 flex items-center justify-center text-gray-300 transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Gallery Images */}
            <div className="px-6 pb-8">
              <div className="grid grid-cols-3 gap-4">
                {galleryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className={`aspect-square rounded-2xl overflow-hidden shadow-xl transition-all duration-300 group cursor-pointer ${
                      idx === currentImageIndex ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Gallery ${idx + 1}`}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}