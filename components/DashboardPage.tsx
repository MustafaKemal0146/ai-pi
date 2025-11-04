import React from 'react';
import type { Article } from '../types';
import { StatsOverview } from './StatsOverview';
import { CategoryChart } from './CategoryChart';
import { ArticleList } from './ArticleList';

interface DashboardPageProps {
  articles: Article[];
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ articles }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-grow">
      {/* Left column */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsOverview articles={articles} />
        </div>
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex-grow min-h-[400px]">
          <CategoryChart articles={articles} />
        </div>
      </div>

      {/* Right column */}
      <div className="lg:col-span-1 bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col">
        <ArticleList articles={articles} />
      </div>
    </div>
  );
};