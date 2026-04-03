import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const DashboardLayout = ({ onSearch, searchPlaceholder }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const handleToggleMobileSidebar = () => {
      setIsMobileSidebarOpen(prev => !prev);
    };

    window.addEventListener('toggleMobileSidebar', handleToggleMobileSidebar);
    return () => window.removeEventListener('toggleMobileSidebar', handleToggleMobileSidebar);
  }, []);

  return (
    <div className="min-h-screen bg-page">
      <div className="flex h-screen">
        <Sidebar isMobileOpen={isMobileSidebarOpen} setIsMobileOpen={setIsMobileSidebarOpen} />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header onSearch={onSearch} placeholder={searchPlaceholder} />
          <main className="flex-1 overflow-auto">
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="max-w-frame mx-auto w-full">
                <Outlet />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
