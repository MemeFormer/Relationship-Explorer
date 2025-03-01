import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface OnboardingProps {
  onClose: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState(true);

  useEffect(() => {
    // Check if the user has seen the onboarding before
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    if (hasSeenOnboarding) {
      setShowOnboarding(false);
    }
  }, []);

  const steps = [
    {
      title: 'Welcome to Relationship Explorer',
      content: 'This tool helps you explore complex relationships between people, organizations, and more. Let\'s take a quick tour!',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=300&auto=format&fit=crop'
    },
    {
      title: 'Navigate the Visualization',
      content: 'Zoom in/out using the controls or your mouse wheel. Click and drag to pan around. Click on nodes to see details.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=300&auto=format&fit=crop'
    },
    {
      title: 'Filter and Search',
      content: 'Use the filter panel to show/hide categories. Use the search bar to find specific nodes quickly.',
      image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=300&auto=format&fit=crop'
    },
    {
      title: 'Share Your Discoveries',
      content: 'Use the share button to generate a link to your current view, including any selected node.',
      image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=300&auto=format&fit=crop'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    onClose();
  };

  if (!showOnboarding) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="relative">
          <img 
            src={steps[currentStep].image} 
            alt={steps[currentStep].title}
            className="w-full h-40 object-cover"
          />
          <button 
            onClick={handleFinish}
            className="absolute top-2 right-2 p-1 bg-white rounded-full"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <h2 className="text-xl font-bold mb-2">{steps[currentStep].title}</h2>
          <p className="text-gray-700 mb-6">{steps[currentStep].content}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex space-x-1">
              {steps.map((_, index) => (
                <div 
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentStep ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            
            <div className="flex space-x-2">
              {currentStep > 0 && (
                <button
                  onClick={handlePrevious}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Previous
                </button>
              )}
              
              <button
                onClick={handleNext}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                {currentStep < steps.length - 1 ? 'Next' : 'Get Started'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;