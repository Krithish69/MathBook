import React, { useState, useEffect } from 'react';

const ComplementAnimation: React.FC = () => {
  const [showComplement, setShowComplement] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowComplement(prev => !prev);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-6">
      <h4 className="text-lg font-semibold text-gray-800">
        Set Complement (A')
      </h4>
      
      <div className="relative w-80 h-60 bg-gray-100 rounded-lg border-2 border-gray-300">
        <svg width="100%" height="100%" viewBox="0 0 320 240">
          {/* Universal set background */}
          <rect 
            x="15" 
            y="15" 
            width="290" 
            height="210" 
            fill={showComplement ? "rgba(34, 197, 94, 0.4)" : "rgba(156, 163, 175, 0.2)"} 
            rx="10"
            className="transition-all duration-500"
          />
          <text x="25" y="35" className="text-sm font-bold fill-gray-700">U (Universal Set)</text>
          
          {/* Set A */}
          <circle
            cx="160"
            cy="120"
            r="50"
            fill={showComplement ? "white" : "rgba(59, 130, 246, 0.6)"}
            stroke="#3B82F6"
            strokeWidth="3"
            className="transition-all duration-500"
          />
          <text x="140" y="90" className="text-lg font-bold fill-blue-700">A</text>
          
          {/* Elements in A */}
          <circle cx="145" cy="110" r="3" fill="#1E40AF" />
          <text x="140" y="115" className="text-xs fill-blue-800">2</text>
          
          <circle cx="160" cy="125" r="3" fill="#1E40AF" />
          <text x="155" y="130" className="text-xs fill-blue-800">4</text>
          
          <circle cx="175" cy="135" r="3" fill="#1E40AF" />
          <text x="170" y="140" className="text-xs fill-blue-800">6</text>
          
          {/* Elements in A' (complement) */}
          {showComplement && (
            <>
              <circle cx="60" cy="60" r="3" fill="#16A34A" />
              <text x="55" y="65" className="text-xs fill-green-800">1</text>
              
              <circle cx="90" cy="80" r="3" fill="#16A34A" />
              <text x="85" y="85" className="text-xs fill-green-800">3</text>
              
              <circle cx="240" cy="70" r="3" fill="#16A34A" />
              <text x="235" y="75" className="text-xs fill-green-800">5</text>
              
              <circle cx="270" cy="100" r="3" fill="#16A34A" />
              <text x="265" y="105" className="text-xs fill-green-800">7</text>
              
              <circle cx="80" cy="180" r="3" fill="#16A34A" />
              <text x="75" y="185" className="text-xs fill-green-800">8</text>
              
              <circle cx="250" cy="190" r="3" fill="#16A34A" />
              <text x="245" y="195" className="text-xs fill-green-800">9</text>
            </>
          )}
        </svg>
      </div>

      <div className={`text-center p-4 rounded-lg border max-w-md transition-colors duration-500 ${
        showComplement 
          ? 'bg-green-50 border-green-200' 
          : 'bg-blue-50 border-blue-200'
      }`}>
        <p className={`font-semibold ${showComplement ? 'text-green-800' : 'text-blue-800'}`}>
          {showComplement 
            ? "A' = {1, 3, 5, 7, 8, 9} (elements in U but not in A)"
            : "A = {2, 4, 6} within Universal Set U = {1, 2, 3, 4, 5, 6, 7, 8, 9}"
          }
        </p>
      </div>

      <div className="text-center text-sm text-gray-600">
        <p>Complement includes all elements in the universal set except those in A</p>
      </div>
    </div>
  );
};

export default ComplementAnimation;