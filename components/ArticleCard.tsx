import React from 'react';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
}

const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (seconds < 5) return "az önce";
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " yıl önce";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " ay önce";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " gün önce";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " saat önce";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " dakika önce";
    return Math.floor(seconds) + " saniye önce";
}


export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
    const sourceHostname = new URL(article.source_url).hostname.replace('www.', '');

    const categoryColorMap: Record<string, string> = {
        'Teknoloji': 'bg-cyan-500/20 text-cyan-300',
        'Ekonomi': 'bg-green-500/20 text-green-300',
        'Sanat': 'bg-purple-500/20 text-purple-300',
        'Tarih': 'bg-amber-500/20 text-amber-300',
        'Spor': 'bg-red-500/20 text-red-300',
        'Bilim': 'bg-blue-500/20 text-blue-300',
        'Kültür': 'bg-pink-500/20 text-pink-300',
        'Gündem': 'bg-yellow-500/20 text-yellow-300',
        'Politika': 'bg-gray-500/20 text-gray-300',
    };
    const categoryClass = categoryColorMap[article.category] || 'bg-gray-500/20 text-gray-300';
  
    return (
    <div className="bg-gray-800/60 p-4 rounded-lg border border-gray-700 space-y-3 transition-all duration-300 hover:border-cyan-600/70">
      <div>
        <span className="text-xs text-cyan-400 font-semibold tracking-wider">BAŞLIK</span>
        <h3 className="text-base font-bold text-gray-100 mt-1">{article.title}</h3>
      </div>
      
      <div>
        <span className="text-xs text-cyan-400 font-semibold tracking-wider">METİN (ÖZET)</span>
        <p className="text-sm text-gray-400 mt-1 leading-relaxed">{article.summary}</p>
      </div>

      <div className="border-t border-gray-700 my-2"></div>

      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm items-center">
        <div>
            <span className="text-gray-500 font-semibold">SİTE: </span>
            <a 
                href={article.source_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 hover:text-cyan-400 transition-colors inline-flex items-center space-x-1"
            >
                <span>{sourceHostname}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
            </a>
        </div>
        <div>
            <span className="text-gray-500 font-semibold">ÇEKİM TARİHİ: </span>
            <span className="text-gray-300">{timeAgo(article.created_at)}</span>
        </div>
        <div className="flex items-center">
            <span className="text-gray-500 font-semibold mr-2">KATEGORİ: </span>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryClass}`}>
                {article.category}
            </span>
        </div>
      </div>
    </div>
  );
};