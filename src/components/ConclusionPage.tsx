import React from 'react';
import { Page } from '../data/pages';
import { Trophy, Star, BookOpen } from 'lucide-react';

interface ConclusionPageProps {
  page: Page;
}

const ConclusionPage: React.FC<ConclusionPageProps> = ({ page }) => {
  return (
    <div className="bg-gradient-to-br from-green-600 via-teal-600 to-blue-600 text-white rounded-2xl shadow-2xl p-8 min-h-[600px] flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <Star
            key={i}
            className="absolute w-4 h-4 text-yellow-300 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center z-10 max-w-2xl">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <Trophy className="w-24 h-24 text-yellow-300" />
            <div className="absolute -inset-2 bg-yellow-400/20 rounded-full animate-ping"></div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">{page.title}</h1>

        {page.content.text && (
          <div className="space-y-6 text-lg text-green-50 mb-8">
            {page.content.text.map((paragraph, index) => (
              <p key={index} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <BookOpen className="w-6 h-6" />
            <h3 className="text-xl font-semibold">Course Completed!</h3>
          </div>
          <p className="text-green-100">
            You've mastered the fundamentals of Set Theory through interactive learning.
          </p>
        </div>

        <div className="mt-8 text-green-200">
          <p className="text-sm">Thank you for your dedication to learning mathematics!</p>
        </div>
      </div>
    </div>
  );
};

export default ConclusionPage;