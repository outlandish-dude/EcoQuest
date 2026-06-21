import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNavigation } from './TopNavigation';
import { MobileDrawer } from './MobileDrawer';
import { Footer } from './Footer';
import { PageTransition } from '../ui/PageTransition';

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-surface overflow-hidden">
      {/* Sidebar — desktop only */}
      <div className="hidden md:block w-64 flex-shrink-0 border-r border-surface-border bg-surface-card">
        <Sidebar />
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main content area */}
      <div className="flex flex-col flex-1 overflow-hidden relative min-w-0">
        <TopNavigation onMenuOpen={() => setMobileOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8 max-w-7xl mx-auto h-full">
            <PageTransition className="h-full">
              <Outlet />
            </PageTransition>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};
