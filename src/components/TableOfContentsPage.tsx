import { BookOpen, PenTool, Play, Trophy } from 'lucide-react';
import React from 'react';
import { pages } from '../data/pages';

interface TableOfContentsPageProps {
  goToPage?: (pageIndex: number) => void;
}

const TableOfContentsPage: React.FC<TableOfContentsPageProps> = ({ goToPage }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'exercise':
        return <PenTool className="w-4 h-4" />;
      case 'conclusion':
        return <Trophy className="w-4 h-4" />;
      default:
        return <Play className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'exercise':
        return 'Exercise';
      case 'conclusion':
        return 'Conclusion';
      default:
        return 'Chapter';
    }
  };

  const contentPages = pages.filter(page => page.type !== 'cover' && page.type !== 'toc');

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="text-center mb-8">
        <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Table of Contents</h1>
        <p className="text-gray-600">Navigate through the interactive chapters</p>
      </div>

      <div className="grid gap-3 max-h-96 overflow-y-auto">
        {contentPages.map((page, idx) => {
          // Find the real index in the pages array
          const realIndex = pages.findIndex(p => p.id === page.id);
          return (
            <button
              key={page.id}
              className="flex items-center w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-blue-100 transition-colors focus:outline-none"
              onClick={() => goToPage && goToPage(realIndex)}
            >
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mr-4">
                {idx + 1}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  {getIcon(page.type)}
                  <span className="text-xs text-gray-500 uppercase font-medium">
                    {getTypeLabel(page.type)}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-800">{page.title}</h3>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-600">
          Use the navigation arrows or click the menu button to jump to any chapter
        </p>
      </div>
    </div>
  );
};

export default TableOfContentsPage;