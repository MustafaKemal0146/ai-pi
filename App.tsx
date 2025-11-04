import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { useMockAgent } from './hooks/useMockAgent';
import { DashboardPage } from './components/DashboardPage';
import { ArticleListPage } from './components/ArticleListPage';
import { SettingsPage } from './components/SettingsPage';

function App() {
  const { articles, status, startAgent, pauseAgent, resetAgent } = useMockAgent();
  const [activeView, setActiveView] = useState('dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'articles':
        return <ArticleListPage articles={articles} />;
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      default:
        return <DashboardPage articles={articles} />;
    }
  };

  return (
    <div className="bg-gray-900 text-gray-200 font-sans flex min-h-screen">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <Header 
          agentStatus={status}
          articles={articles}
          onStart={startAgent}
          onPause={pauseAgent}
          onReset={resetAgent}
        />
        
        <div className="flex-grow flex flex-col">
          {renderContent()}
        </div>

      </main>
    </div>
  );
}

export default App;
