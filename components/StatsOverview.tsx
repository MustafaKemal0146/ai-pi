
import React, { useMemo } from 'react';
import type { Article } from '../types';

interface StatsOverviewProps {
  articles: Article[];
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex items-center space-x-4">
    <div className="bg-gray-700 p-3 rounded-full">
      {icon}
    </div>
    <div>
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

export const StatsOverview: React.FC<StatsOverviewProps> = ({ articles }) => {
  const stats = useMemo(() => {
    const totalArticles = articles.length;
    const sources = new Set(articles.map(a => new URL(a.source_url).hostname));
    const categories = new Set(articles.map(a => a.category));
    return {
      totalArticles,
      uniqueSources: sources.size,
      uniqueCategories: categories.size
    };
  }, [articles]);

  return (
    <>
      <StatCard title="Toplam Makale" value={stats.totalArticles} icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>} />
      <StatCard title="Benzersiz Kaynak" value={stats.uniqueSources} icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>} />
      <StatCard title="Farklı Kategori" value={stats.uniqueCategories} icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><path d="m15.09 13.6-2.2-2.2 2.2-2.2"/><path d="m10.39 15.8 2.2-2.2-2.2-2.2"/><path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/></svg>} />
    </>
  );
};
