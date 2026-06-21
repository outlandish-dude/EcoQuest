import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Leaf, Bot, Target, Globe2, BarChart3 } from 'lucide-react';

// ── SVG Icons (lucide-react v1 doesn't export Github/Linkedin) ────────────────
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// ── Data ──────────────────────────────────────────────────────────────────────
const features = [
  { icon: Globe2,    title: 'Carbon Twin World',    desc: 'A living 3D ecosystem that reacts in real-time to your carbon footprint data.' },
  { icon: Bot,       title: 'AI Coach & Auditor',   desc: 'Gemini-powered personalised coaching and detailed carbon audit reports.' },
  { icon: Target,    title: 'Daily Challenges',      desc: 'Habit-forming eco-challenges that earn XP and improve your world health.' },
  { icon: BarChart3, title: 'Impact Simulator',      desc: 'Simulate lifestyle changes and see projected CO₂ savings over time.' },
];

// ── Framer Motion Variants ────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ── Component ─────────────────────────────────────────────────────────────────
export const Landing = () => {
  return (
    <div className="flex-1 flex flex-col">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow opacity-50 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl z-10 w-full"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-eco-500/30 bg-eco-500/10 text-eco-400 font-medium text-sm mb-6">
            ✨ Introducing ECOQUEST
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            Meet your <span className="text-gradient-eco">Carbon Twin</span>.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto px-2">
            Transform invisible emissions into a living 3D world. See the direct impact of your daily choices on your personal ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/auth">
              <Button size="lg" className="text-base sm:text-lg w-full sm:w-auto">
                Start Assessment
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="lg" variant="secondary" className="text-base sm:text-lg w-full sm:w-auto">
                Try the Platform
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── Features Grid ────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-6xl mx-auto w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              className="glass-card p-5 flex flex-col gap-3 hover:border-eco-500/30 transition-colors duration-300"
            >
              <div className="p-2.5 bg-eco-500/10 rounded-xl w-fit">
                <f.icon className="w-5 h-5 text-eco-500" />
              </div>
              <h3 className="font-display font-bold text-white text-sm">{f.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Developer Section ─────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-6xl mx-auto w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="flex flex-col items-center"
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-widest text-eco-500 mb-3">
            Developer
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-display font-bold text-white mb-12 text-center">
            Built with passion for the planet 🌍
          </motion.h2>

          {/* Card */}
          <motion.div
            variants={fadeUp}
            className="glass-card eco-glow p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 max-w-2xl w-full"
          >
            {/* Avatar placeholder */}
            <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-eco-500/30 to-eco-700/30 border border-eco-500/30 flex items-center justify-center">
              <Leaf className="w-10 h-10 text-eco-400" />
            </div>

            {/* Info */}
            <div className="flex flex-col items-center sm:items-start gap-3 min-w-0 flex-1 text-center sm:text-left">
              <div>
                <h3 className="text-xl font-display font-bold text-white">Rajdeep Dutta</h3>
                <p className="text-eco-400 font-medium text-sm mt-0.5">B.Tech CSE (AI &amp; ML)</p>
                <p className="text-slate-500 text-sm">VIT-AP University</p>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                Passionate about{' '}
                <span className="text-eco-400 font-medium">AI</span>,{' '}
                <span className="text-eco-400 font-medium">Machine Learning</span>,{' '}
                <span className="text-eco-400 font-medium">Sustainability</span>, and{' '}
                <span className="text-eco-400 font-medium">Software Engineering</span>.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-1">
                <a
                  href="https://github.com/outlandish-dude"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-elevated border border-surface-border text-slate-300 hover:text-white hover:border-eco-500/40 transition-all duration-200 text-sm font-medium"
                  aria-label="Rajdeep's GitHub"
                >
                  <GithubIcon />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/rajdeepdutta27/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-elevated border border-surface-border text-slate-300 hover:text-[#0A66C2] hover:border-[#0A66C2]/40 transition-all duration-200 text-sm font-medium"
                  aria-label="Rajdeep's LinkedIn"
                >
                  <LinkedinIcon />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
};
