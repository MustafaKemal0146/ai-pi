import React from 'react';
import type { Article } from '../types';
import { ArticleCard } from './ArticleCard';

interface ArticleListProps {
  articles: Article[];
}

export const ArticleList: React.FC<ArticleListProps> = ({ articles }) => {
  return (
    <div className="h-full flex flex-col">
      <h2 className="text-lg font-semibold text-white mb-4">Gelen Son Makaleler</h2>
      {articles.length > 0 ? (
        <div className="flex-grow overflow-y-auto space-y-4 pr-2 -mr-2">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex-grow flex items-center justify-center text-center text-gray-500">
          <p>Ajanı başlatarak makalelerin <br/> gelmesini sağlayın.</p>
        </div>
      )}
    </div>
  );
};
