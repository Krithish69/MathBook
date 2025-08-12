import { Book, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import PageContent from './components/PageContent';
import ProgressBar from './components/ProgressBar';
import TableOfContents from './components/TableOfContents';
import { pages } from './data/pages';
import './pageFlip.css';

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [showTOC, setShowTOC] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextPage = () => {
    if (currentPage < pages.length - 1 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsAnimating(false);
      }, 150);
    }
  };

  const prevPage = () => {
    if (currentPage > 0 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsAnimating(false);
      }, 150);
    }
  };

  const goToPage = (pageIndex: number) => {
    if (pageIndex !== currentPage && !isAnimating) {
      setIsAnimating(true);
      setShowTOC(false);
      setTimeout(() => {
        setCurrentPage(pageIndex);
        setIsAnimating(false);
      }, 150);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
      if (e.key === 'Escape') setShowTOC(false);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPage, isAnimating]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Book className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">Set Theory Interactive</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowTOC(!showTOC)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="text-sm text-gray-600">
              Page {currentPage + 1} of {pages.length}
            </div>
          </div>
        </div>
        
        <ProgressBar current={currentPage + 1} total={pages.length} />
      </header>

      <div className="relative">
        {/* Table of Contents Sidebar */}
        <div className={`fixed inset-y-0 left-0 w-80 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
          showTOC ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">Table of Contents</h2>
            <button
              onClick={() => setShowTOC(false)}
              className="p-1 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <TableOfContents 
            pages={pages} 
            currentPage={currentPage} 
            onPageSelect={goToPage} 
          />
        </div>

        {/* Overlay */}
        {showTOC && (
          <div 
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setShowTOC(false)}
          />
        )}

        {/* Main Content */}
        <main className="max-w-4xl mx-auto p-6">
          <SwitchTransition mode="out-in">
            <CSSTransition
              key={currentPage}
              timeout={600}
              classNames="page-flip"
            >
              <div>
                <PageContent page={pages[currentPage]} pageNumber={currentPage + 1} goToPage={goToPage} />
              </div>
            </CSSTransition>
          </SwitchTransition>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                currentPage === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-blue-600 hover:bg-blue-50 hover:shadow-sm'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: Math.min(5, pages.length) }, (_, i) => {
                let pageIndex;
                if (pages.length <= 5) {
                  pageIndex = i;
                } else if (currentPage <= 2) {
                  pageIndex = i;
                } else if (currentPage >= pages.length - 3) {
                  pageIndex = pages.length - 5 + i;
                } else {
                  pageIndex = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageIndex}
                    onClick={() => goToPage(pageIndex)}
                    className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${
                      pageIndex === currentPage
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pageIndex + 1}
                  </button>
                );
              })}
            </div>

            <button
              onClick={nextPage}
              disabled={currentPage === pages.length - 1}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                currentPage === pages.length - 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-blue-600 hover:bg-blue-50 hover:shadow-sm'
              }`}
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;