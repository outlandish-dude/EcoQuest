import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';

export const Landing = () => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center relative">
        <div className="absolute inset-0 bg-hero-glow opacity-50"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl z-10"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-eco-500/30 bg-eco-500/10 text-eco-400 font-medium text-sm mb-6">
            ✨ Introducing ECOQUEST
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            Meet your <span className="text-gradient-eco">Carbon Twin</span>.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Transform invisible emissions into a living 3D world. See the direct impact of your daily choices on your personal ecosystem.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/auth">
              <Button size="lg" className="text-lg">Start Assessment</Button>
            </Link>
            <Link to="/simulator">
              <Button size="lg" variant="secondary" className="text-lg">Try Simulator</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
