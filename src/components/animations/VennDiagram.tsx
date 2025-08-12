import React, { useState, useEffect } from 'react';

const VennDiagram: React.FC = () => {
  const [highlightA, setHighlightA] = useState(false);
  const [highlightB, setHighlightB] = useState(false);
  const [highlightIntersection, setHighlightIntersection] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightA(prev => !prev);
      setTimeout(() => setHighlightB(prev => !prev), 1000);
      setTimeout(() => setHighlightIntersection(prev => !prev), 2000);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-6">
      <h4 className="text-lg font-semibold text-gray-800">Interactive Venn Diagram</h4>
      
      <div className="relative w-80 h-60 bg-gray-100 rounded-lg border-2 border-gray-300">
        <svg width="100%" height="100%" viewBox="0 0 320 240">
          {/* Universe rectangle */}
          <rect x="10" y="10" width="300" height="220" fill="none" stroke="#666" strokeWidth="2" rx="10" />
          <text x="20" y="30" className="text-sm font-semibold fill-gray-600">U (Universal Set)</text>
          
          {/* Set A circle */}
          <circle
            cx="130"
            cy="120"
            r="60"
            fill={highlightA ? "rgba(59, 130, 246, 0.6)" : "rgba(59, 130, 246, 0.3)"}
            stroke="#3B82F6"
            strokeWidth="3"
            className="transition-all duration-500"
          />
          <text x="90" y="90" className="text-lg font-bold fill-blue-700">A</text>
          
          {/* Set B circle */}
          <circle
            cx="190"
            cy="120"
            r="60"
            fill={highlightB ? "rgba(239, 68, 68, 0.6)" : "rgba(239, 68, 68, 0.3)"}
            stroke="#EF4444"
            strokeWidth="3"
            className="transition-all duration-500"
          />
          <text x="210" y="90" className="text-lg font-bold fill-red-700">B</text>
          
          {/* Intersection highlight */}
          {highlightIntersection && (
            <path
              d="M 160 120 A 60 60 0 0 1 160 180 A 60 60 0 0 1 160 120"
              fill="rgba(168, 85, 247, 0.8)"
              className="animate-pulse"
            />
          )}
          
          <text x="150" y="125" className="text-sm font-bold fill-purple-700">A ∩ B</text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="w-4 h-4 bg-blue-400 rounded-full mx-auto mb-2"></div>
          <span className="font-semibold">Set A</span>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
          <div className="w-4 h-4 bg-red-400 rounded-full mx-auto mb-2"></div>
          <span className="font-semibold">Set B</span>
        </div>
        <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
          <div className="w-4 h-4 bg-purple-400 rounded-full mx-auto mb-2"></div>
          <span className="font-semibold">A ∩ B</span>
        </div>
      </div>
    </div>
  );
};

export default VennDiagram;