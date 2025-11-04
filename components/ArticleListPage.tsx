import React from 'react';
import type { Article } from '../types';
import { ArticleCard } from './ArticleCard';

interface ArticleListPageProps {
  articles: Article[];
}

export const ArticleListPage: React.FC<ArticleListPageProps> = ({ articles }) => {
  return (
    <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex-grow flex flex-col">
      <h2 className="text-xl font-bold text-white mb-6">Tüm Makaleler ({articles.length})</h2>
      {articles.length > 0 ? (
        <div className="flex-grow overflow-y-auto space-y-4 pr-2 -mr-2">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex-grow flex items-center justify-center text-center text-gray-500">
          <p>Gösterilecek makale bulunamadı. <br/> Ajanı başlatarak veri toplayabilirsiniz.</p>
        </div>
      )}
    </div>
  );
};