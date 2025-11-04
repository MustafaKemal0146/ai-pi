import React, { useMemo } from 'react';
import type { Article } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface CategoryChartProps {
  articles: Article[];
}

export const CategoryChart: React.FC<CategoryChartProps> = ({ articles }) => {
  const data = useMemo(() => {
    // FIX: The generic on `reduce` can cause issues in some TypeScript configurations.
    // Typing the initial value of `reduce` ensures `categoryCounts` has the correct type `Record<string, number>`,
    // which in turn correctly types `count` as a number for the sort function.
    const categoryCounts = articles.reduce((acc, article) => {
      acc[article.category] = (acc[article.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(categoryCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [articles]);

  return (
    <div className="h-full w-full flex flex-col">
        <h2 className="text-lg font-semibold text-white mb-4">Kategori Dağılımı</h2>
        <div className="flex-grow min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                    data={data} 
                    layout="vertical" 
                    margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                    barCategoryGap="35%"
                >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis type="number" stroke="#9ca3af" />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" width={80} tick={{ fill: '#d1d5db' }} />
                <Tooltip
                    contentStyle={{
                    backgroundColor: '#1f2937',
                    borderColor: '#374151',
                    color: '#e5e7eb'
                    }}
                    cursor={{ fill: 'rgba(107, 114, 128, 0.2)' }}
                />
                <Bar dataKey="count" fill="#22d3ee" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};
