import React from 'react';
import { Page } from '../data/pages';
import { Play, PenTool, Trophy } from 'lucide-react';

interface TableOfContentsProps {
  pages: Page[];
  currentPage: number;
  onPageSelect: (pageIndex: number) => void;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ pages, currentPage, onPageSelect }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'exercise':
        return <PenTool className="w-4 h-4 text-purple-600" />;
      case 'conclusion':
        return <Trophy className="w-4 h-4 text-green-600" />;
      default:
        return <Play className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 space-y-2">
        {pages.map((page, index) => (
          <button
            key={page.id}
            onClick={() => onPageSelect(index)}
            className={`w-full text-left p-3 rounded-lg transition-all ${
              currentPage === index
                ? 'bg-blue-100 border-l-4 border-blue-600'
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold ${
                currentPage === index 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {index + 1}
              </span>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  {getIcon(page.type)}
                  <span className="text-xs text-gray-500 uppercase font-medium">
                    {page.type === 'exercise' ? 'Exercise' : page.type === 'conclusion' ? 'Conclusion' : 'Chapter'}
                  </span>
                </div>
                <h3 className={`text-sm font-medium truncate ${
                  currentPage === index ? 'text-blue-800' : 'text-gray-800'
                }`}>
                  {page.title}
                </h3>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TableOfContents;