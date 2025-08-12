import React, { useState, useEffect } from 'react';

const UnionAnimation: React.FC = () => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => (prev + 1) % 4);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getPhaseDescription = () => {
    switch (phase) {
      case 0: return "Set A contains elements: {1, 2, 3}";
      case 1: return "Set B contains elements: {3, 4, 5}";
      case 2: return "Union A ∪ B combines all elements";
      case 3: return "Result: A ∪ B = {1, 2, 3, 4, 5}";
      default: return "";
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h4 className="text-lg font-semibold text-gray-800">Set Union (A ∪ B)</h4>
      
      <div className="relative w-80 h-60 bg-gray-100 rounded-lg border-2 border-gray-300">
        <svg width="100%" height="100%" viewBox="0 0 320 240">
          {/* Set A */}
          <circle
            cx="130"
            cy="120"
            r="60"
            fill={phase >= 0 ? "rgba(59, 130, 246, 0.4)" : "transparent"}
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
            fill={phase >= 1 ? "rgba(239, 68, 68, 0.4)" : "transparent"}
            stroke="#EF4444"
            strokeWidth="3"
            className="transition-all duration-500"
          />
          <text x="210" y="90" className="text-lg font-bold fill-red-700">B</text>
          
          {/* Union highlight */}
          {phase >= 2 && (
            <>
              <circle cx="130" cy="120" r="60" fill="rgba(34, 197, 94, 0.6)" className="animate-pulse" />
              <circle cx="190" cy="120" r="60" fill="rgba(34, 197, 94, 0.6)" className="animate-pulse" />
            </>
          )}
          
          {/* Elements */}
          {phase >= 0 && (
            <>
              <circle cx="105" cy="120" r="3" fill="#1E40AF" />
              <text x="100" y="125" className="text-xs fill-blue-800">1</text>
              <circle cx="120" cy="105" r="3" fill="#1E40AF" />
              <text x="115" y="110" className="text-xs fill-blue-800">2</text>
            </>
          )}
          
          <circle cx="160" cy="120" r="3" fill="#7C3AED" />
          <text x="155" y="125" className="text-xs fill-purple-800">3</text>
          
          {phase >= 1 && (
            <>
              <circle cx="200" cy="105" r="3" fill="#DC2626" />
              <text x="195" y="110" className="text-xs fill-red-800">4</text>
              <circle cx="215" cy="120" r="3" fill="#DC2626" />
              <text x="210" y="125" className="text-xs fill-red-800">5</text>
            </>
          )}
        </svg>
      </div>

      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200 max-w-md">
        <p className="font-semibold text-green-800">{getPhaseDescription()}</p>
      </div>

      <div className="text-center text-sm text-gray-600">
        <p>Union includes all elements from both sets (no duplicates)</p>
      </div>
    </div>
  );
};

export default UnionAnimation;