import React from 'react';
import { Page } from '../data/pages';
import VennDiagram from './animations/VennDiagram';
import UnionAnimation from './animations/UnionAnimation';
import IntersectionAnimation from './animations/IntersectionAnimation';
import DifferenceAnimation from './animations/DifferenceAnimation';
import ComplementAnimation from './animations/ComplementAnimation';
import DeMorganAnimation from './animations/DeMorganAnimation';

interface ContentPageProps {
  page: Page;
  pageNumber: number;
}

const ContentPage: React.FC<ContentPageProps> = ({ page, pageNumber }) => {
  const renderAnimation = (animationType?: string) => {
    switch (animationType) {
      case 'venn-basic':
        return <VennDiagram />;
      case 'union':
        return <UnionAnimation />;
      case 'intersection':
        return <IntersectionAnimation />;
      case 'difference':
        return <DifferenceAnimation />;
      case 'complement':
        return <ComplementAnimation />;
      case 'demorgan':
        return <DeMorganAnimation />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 min-h-[600px]">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full">
            Chapter {pageNumber}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{page.title}</h1>
      </div>

      <div className="prose prose-lg max-w-none">
        {page.content.text && (
          <div className="mb-8">
            {page.content.text.map((paragraph, index) => (
              <p key={index} className="text-gray-700 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {page.content.formula && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8 rounded-r-lg">
            <div className="text-sm text-blue-600 font-semibold mb-2">Formula</div>
            <div className="text-lg font-mono text-blue-800">{page.content.formula}</div>
          </div>
        )}

        {page.content.definitions && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Definitions</h3>
            <div className="grid gap-4">
              {page.content.definitions.map((def, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                  <div className="flex items-start space-x-3">
                    <span className="text-lg font-mono text-blue-600 bg-blue-100 px-2 py-1 rounded">
                      {def.term}
                    </span>
                    <p className="text-gray-700 flex-1">{def.definition}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page.content.examples && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Examples</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              {page.content.examples.map((example, index) => (
                <div key={index} className="mb-3 last:mb-0">
                  <code className="text-green-800 bg-green-100 px-2 py-1 rounded text-sm">
                    {example}
                  </code>
                </div>
              ))}
            </div>
          </div>
        )}

        {page.content.animation && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Interactive Visualization</h3>
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-200">
              {renderAnimation(page.content.animation)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentPage;