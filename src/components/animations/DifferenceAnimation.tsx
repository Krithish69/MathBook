import React, { useState, useEffect } from 'react';

const DifferenceAnimation: React.FC = () => {
  const [showAMinusB, setShowAMinusB] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowAMinusB(prev => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-6">
      <h4 className="text-lg font-semibold text-gray-800">
        Set Difference: {showAMinusB ? 'A - B' : 'B - A'}
      </h4>
      
      <div className="relative w-80 h-60 bg-gray-100 rounded-lg border-2 border-gray-300">
        <svg width="100%" height="100%" viewBox="0 0 320 240">
          {/* Set A */}
          <circle
            cx="130"
            cy="120"
            r="60"
            fill={showAMinusB ? "rgba(59, 130, 246, 0.6)" : "rgba(59, 130, 246, 0.2)"}
            stroke="#3B82F6"
            strokeWidth="3"
            className="transition-all duration-500"
          />
          <text x="90" y="90" className="text-lg font-bold fill-blue-700">A</text>
          
          {/* Set B */}
          <circle
            cx="190"
            cy="120"
            r="60"
            fill={!showAMinusB ? "rgba(239, 68, 68, 0.6)" : "rgba(239, 68, 68, 0.2)"}
            stroke="#EF4444"
            strokeWidth="3"
            className="transition-all duration-500"
          />
          <text x="210" y="90" className="text-lg font-bold fill-red-700">B</text>
          
          {/* Remove intersection from the highlighted set */}
          {showAMinusB ? (
            <path
              d="M 160 60 A 60 60 0 0 1 160 180 A 60 60 0 0 0 160 60"
              fill="white"
              opacity="0.8"
            />
          ) : (
            <path
              d="M 160 60 A 60 60 0 0 0 160 180 A 60 60 0 0 1 160 60"
              fill="white"
              opacity="0.8"
            />
          )}
          
          {/* Elements */}
          <circle cx="105" cy="110" r="3" fill={showAMinusB ? "#1E40AF" : "#9CA3AF"} />
          <text x="100" y="115" className={`text-xs ${showAMinusB ? 'fill-blue-800' : 'fill-gray-500'}`}>1</text>
          
          <circle cx="110" cy="130" r="3" fill={showAMinusB ? "#1E40AF" : "#9CA3AF"} />
          <text x="105" y="135" className={`text-xs ${showAMinusB ? 'fill-blue-800' : 'fill-gray-500'}`}>2</text>
          
          {/* Common elements (excluded) */}
          <circle cx="145" cy="110" r="3" fill="#9CA3AF" />
          <text x="140" y="115" className="text-xs fill-gray-500">3</text>
          <circle cx="175" cy="130" r="3" fill="#9CA3AF" />
          <text x="170" y="135" className="text-xs fill-gray-500">4</text>
          
          <circle cx="210" cy="110" r="3" fill={!showAMinusB ? "#DC2626" : "#9CA3AF"} />
          <text x="205" y="115" className={`text-xs ${!showAMinusB ? 'fill-red-800' : 'fill-gray-500'}`}>5</text>
          
          <circle cx="215" cy="130" r="3" fill={!showAMinusB ? "#DC2626" : "#9CA3AF"} />
          <text x="210" y="135" className={`text-xs ${!showAMinusB ? 'fill-red-800' : 'fill-gray-500'}`}>6</text>
        </svg>
      </div>

      <div className={`text-center p-4 rounded-lg border max-w-md transition-colors duration-500 ${
        showAMinusB 
          ? 'bg-blue-50 border-blue-200' 
          : 'bg-red-50 border-red-200'
      }`}>
        <p className={`font-semibold ${showAMinusB ? 'text-blue-800' : 'text-red-800'}`}>
          {showAMinusB 
            ? "A - B = {1, 2} (elements in A but not in B)"
            : "B - A = {5, 6} (elements in B but not in A)"
          }
        </p>
      </div>

      <div className="text-center text-sm text-gray-600">
        <p>Set difference excludes elements that are in both sets</p>
      </div>
    </div>
  );
};

export default DifferenceAnimation;