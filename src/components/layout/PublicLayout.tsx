import { Outlet, Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { PageTransition } from '../ui/PageTransition';
import { Button } from '../ui/Button';

export const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Navbar */}
      <header className="border-b border-surface-border bg-surface-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-eco-500/10 rounded-xl">
              <Leaf className="w-6 h-6 text-eco-500" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">ECOQUEST</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/auth">
              <Button variant="primary" size="sm">Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <PageTransition className="flex-1 flex flex-col">
          <Outlet />
        </PageTransition>
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-border bg-surface py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} ECOQUEST. Your Carbon Twin.</p>
        </div>
      </footer>
    </div>
  );
};
