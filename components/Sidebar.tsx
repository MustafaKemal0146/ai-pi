import React from 'react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: 'dashboard' | 'articles' | 'settings') => void;
}

const navItems = [
    { 
        id: 'dashboard' as const, 
        label: 'Pano', 
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
    },
    { 
        id: 'articles' as const, 
        label: 'Makaleler', 
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
    },
    { 
        id: 'settings' as const, 
        label: 'Ayarlar', 
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"></circle></svg>
    }
];

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="bg-gray-900/70 backdrop-blur-sm border-r border-gray-700/50 w-64 p-6 hidden lg:flex flex-col">
        <div className="flex items-center space-x-3 mb-10">
            <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            </div>
            <h1 className="text-xl font-bold text-white">Gemini Agent</h1>
        </div>

        <nav className="flex flex-col space-y-2">
            {navItems.map(item => {
                const isActive = activeView === item.id;
                const baseClasses = "flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors w-full text-left";
                const activeClasses = "bg-gray-700/50 text-white font-semibold";
                const inactiveClasses = "text-gray-400 hover:bg-gray-700/50 hover:text-white";
                
                return (
                    <button 
                        key={item.id} 
                        onClick={() => setActiveView(item.id)}
                        className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </button>
                )
            })}
        </nav>

        <div className="mt-auto text-center text-xs text-gray-500">
            <p>&copy; 2024 Gemini AI. Tüm hakları saklıdır.</p>
        </div>
    </aside>
  );
};