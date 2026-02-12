
import React, { useState } from 'react';
import { Page } from './types';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Moderation from './pages/Moderation';
import Analytics from './pages/Analytics';
import Admin from './pages/Admin';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LOGIN);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (currentPage === Page.LOGIN) {
    return <Login onLogin={() => setCurrentPage(Page.DASHBOARD)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard />;
      case Page.MODERATION:
        return <Moderation />;
      case Page.ANALYTICS:
        return <Analytics />;
      case Page.ADMIN:
        return <Admin />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-[#1F2121] text-[#F5F5F5] overflow-hidden">
      <Sidebar 
        currentPage={currentPage} 
        onPageChange={setCurrentPage} 
        isOpen={isSidebarOpen} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          currentPage={currentPage} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        />
        <main className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
