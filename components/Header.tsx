import React from 'react';
import type { Article, AgentStatus } from '../types';

interface HeaderProps {
  agentStatus: AgentStatus;
  articles: Article[];
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

const StatusIndicator: React.FC<{ status: AgentStatus }> = ({ status }) => {
    const statusConfig = {
        running: { text: 'Çalışıyor', color: 'bg-green-500' },
        paused: { text: 'Duraklatıldı', color: 'bg-yellow-500' },
        error: { text: 'Hata', color: 'bg-red-500' }
    };
    const config = statusConfig[status];
    return (
        <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${config.color} animate-pulse`}></div>
            <span className="text-gray-300 font-medium">{config.text}</span>
        </div>
    );
};

export const Header: React.FC<HeaderProps> = ({ agentStatus, articles, onStart, onPause, onReset }) => {
  const handleDownloadCSV = () => {
    if (articles.length === 0) {
      alert("İndirilecek veri bulunmuyor. Lütfen önce ajanı başlatın.");
      return;
    }

    const sanitizeField = (field: string) => {
        if (/[",\n]/.test(field)) {
            return `"${field.replace(/"/g, '""')}"`;
        }
        return field;
    };

    const headers = ['Başlık', 'Metin', 'Türü', 'Site', 'Tarih', 'Kategori'];
    const csvRows = [
      headers.join(','),
      ...articles.map(article => [
        sanitizeField(article.title),
        sanitizeField(article.summary),
        sanitizeField(article.quality),
        sanitizeField(article.source_url),
        sanitizeField(article.created_at),
        sanitizeField(article.category)
      ].join(','))
    ];
    
    const csvString = csvRows.join('\n');
    const blob = new Blob([`\uFEFF${csvString}`], { type: 'text/csv;charset=utf-8;' });

    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'gemini_agent_verileri.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-white">İçerik Analiz Ajanı</h1>
        <p className="text-gray-400">Yapay zeka destekli makale analiz ve kategorizasyon paneli.</p>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-gray-800/50 px-4 py-2 rounded-lg border border-gray-700">
            <span className="text-sm font-semibold text-gray-400">AJAN DURUMU:</span>
            <StatusIndicator status={agentStatus} />
        </div>

        {agentStatus === 'running' ? (
          <button 
            onClick={onPause}
            className="bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/40 font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Durdur
          </button>
        ) : (
          <button 
            onClick={onStart}
            className="bg-green-500/20 text-green-300 hover:bg-green-500/40 font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Başlat
          </button>
        )}
        <button
            onClick={onReset}
            className="bg-red-500/20 text-red-300 hover:bg-red-500/40 font-semibold px-4 py-2 rounded-lg transition-colors"
        >
            Sıfırla
        </button>
        <button
            onClick={handleDownloadCSV}
            className="bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/40 font-semibold px-4 py-2 rounded-lg transition-colors"
        >
            İndir (CSV)
        </button>
      </div>
    </header>
  );
};