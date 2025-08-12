import React, { useState, useEffect } from 'react';

const DeMorganAnimation: React.FC = () => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => (prev + 1) % 4);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getDescription = () => {
    switch (phase) {
      case 0: return "Sets A and B in universal set U";
      case 1: return "(A ∪ B)' - Complement of union";
      case 2: return "A' ∩ B' - Intersection of complements";
      case 3: return "De Morgan's Law: (A ∪ B)' = A' ∩ B'";
      default: return "";
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h4 className="text-lg font-semibold text-gray-800">De Morgan's Laws</h4>
      
      <div className="flex space-x-8">
        {/* First diagram */}
        <div className="relative w-60 h-48 bg-gray-100 rounded-lg border">
          <svg width="100%" height="100%" viewBox="0 0 240 192">
            <rect x="10" y="10" width="220" height="172" fill="rgba(156, 163, 175, 0.2)" rx="8" />
            <text x="20" y="30" className="text-xs font-bold fill-gray-600">U</text>
            
            {/* Phase 0 & 1: Show sets A and B */}
            <circle
              cx="90"
              cy="96"
              r="40"
              fill={phase === 0 ? "rgba(59, 130, 246, 0.4)" : phase === 1 ? "white" : "rgba(34, 197, 94, 0.5)"}
              stroke="#3B82F6"
              strokeWidth="2"
            />
            <text x="70" y="70" className="text-sm font-bold fill-blue-700">A</text>
            
            <circle
              cx="150"
              cy="96"
              r="40"
              fill={phase === 0 ? "rgba(239, 68, 68, 0.4)" : phase === 1 ? "white" : "rgba(34, 197, 94, 0.5)"}
              stroke="#EF4444"
              strokeWidth="2"
            />
            <text x="170" y="70" className="text-sm font-bold fill-red-700">B</text>
            
            {/* Phase 1: Highlight complement of union */}
            {phase === 1 && (
              <rect x="10" y="10" width="220" height="172" fill="rgba(34, 197, 94, 0.5)" rx="8" />
            )}
          </svg>
          <div className="text-center mt-2 text-xs">
            {phase <= 1 ? "(A ∪ B)'" : "A' ∩ B'"}
          </div>
        </div>

        {/* Equals sign */}
        <div className="flex items-center">
          <span className="text-3xl font-bold text-gray-600">=</span>
        </div>

        {/* Second diagram */}
        <div className="relative w-60 h-48 bg-gray-100 rounded-lg border">
          <svg width="100%" height="100%" viewBox="0 0 240 192">
            <rect x="10" y="10" width="220" height="172" fill="rgba(156, 163, 175, 0.2)" rx="8" />
            <text x="20" y="30" className="text-xs font-bold fill-gray-600">U</text>
            
            {/* Show complements in phase 2+ */}
            <circle
              cx="90"
              cy="96"
              r="40"
              fill={phase >= 2 ? "white" : "rgba(59, 130, 246, 0.4)"}
              stroke="#3B82F6"
              strokeWidth="2"
            />
            <text x="70" y="70" className="text-sm font-bold fill-blue-700">A</text>
            
            <circle
              cx="150"
              cy="96"
              r="40"
              fill={phase >= 2 ? "white" : "rgba(239, 68, 68, 0.4)"}
              stroke="#EF4444"
              strokeWidth="2"
            />
            <text x="170" y="70" className="text-sm font-bold fill-red-700">B</text>
            
            {/* Phase 2+: Show intersection of complements */}
            {phase >= 2 && (
              <>
                <rect x="10" y="10" width="220" height="172" fill="rgba(34, 197, 94, 0.3)" rx="8" />
                {/* Remove the union area */}
                <circle cx="90" cy="96" r="40" fill="white" />
                <circle cx="150" cy="96" r="40" fill="white" />
              </>
            )}
          </svg>
          <div className="text-center mt-2 text-xs">
            {phase >= 2 ? "A' ∩ B'" : "A' ∩ B'"}
          </div>
        </div>
      </div>

      <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200 max-w-lg">
        <p className="font-semibold text-purple-800 mb-2">{getDescription()}</p>
        <div className="text-sm text-purple-600">
          <p>The complement of a union equals the intersection of the complements</p>
        </div>
      </div>

      <div className="text-center text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
        <p className="font-mono">(A ∪ B)' = A' ∩ B'</p>
        <p className="font-mono">(A ∩ B)' = A' ∪ B'</p>
      </div>
    </div>
  );
};

export default DeMorganAnimation;