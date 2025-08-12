import React from 'react';
import { Page } from '../data/pages';
import ConclusionPage from './ConclusionPage';
import ContentPage from './ContentPage';
import CoverPage from './CoverPage';
import ExercisePage from './ExercisePage';
import TableOfContentsPage from './TableOfContentsPage';

interface PageContentProps {
  page: Page;
  pageNumber: number;
  goToPage?: (pageIndex: number) => void;
}

const PageContent: React.FC<PageContentProps> = ({ page, pageNumber, goToPage }) => {
  switch (page.type) {
    case 'cover':
      return <CoverPage page={page} />;
    case 'toc':
      return <TableOfContentsPage goToPage={goToPage} />;
    case 'content':
      return <ContentPage page={page} pageNumber={pageNumber} />;
    case 'exercise':
      return <ExercisePage page={page} pageNumber={pageNumber} />;
    case 'conclusion':
      return <ConclusionPage page={page} />;
    default:
      return <ContentPage page={page} pageNumber={pageNumber} />;
  }
};

export default PageContent;