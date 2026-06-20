import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNavigation } from './TopNavigation';
import { PageTransition } from '../ui/PageTransition';

export const AppLayout = () => {
  return (
    <div className="flex h-screen bg-surface overflow-hidden">
      {/* Sidebar for Desktop */}
      <div className="hidden md:block w-64 flex-shrink-0 border-r border-surface-border bg-surface-card">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden relative">
        <TopNavigation />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <PageTransition className="max-w-7xl mx-auto h-full">
            <Outlet />
          </PageTransition>
        </main>
      </div>
    </div>
  );
};
