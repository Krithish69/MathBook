import React from 'react';
import { Page } from '../data/pages';
import { BookOpen, Sparkles } from 'lucide-react';

interface CoverPageProps {
  page: Page;
}

const CoverPage: React.FC<CoverPageProps> = ({ page }) => {
  return (
    <div className="min-h-[600px] bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="text-center z-10 max-w-2xl px-8">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <BookOpen className="w-24 h-24 text-white/90" />
            <Sparkles className="w-8 h-8 absolute -top-2 -right-2 text-yellow-300 animate-bounce" />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          {page.title}
        </h1>

        {page.content.subtitle && (
          <h2 className="text-2xl md:text-3xl text-blue-100 mb-8 font-light">
            {page.content.subtitle}
          </h2>
        )}

        {page.content.text && (
          <div className="space-y-4 text-lg text-blue-50">
            {page.content.text.map((text, index) => (
              <p key={index} className="leading-relaxed">
                {text}
              </p>
            ))}
          </div>
        )}

        <div className="mt-12 text-blue-200">
          <p className="text-sm">Interactive • Visual • Comprehensive</p>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;