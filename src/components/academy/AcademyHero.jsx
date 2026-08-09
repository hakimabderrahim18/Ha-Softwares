import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BlobBackground, CTAButton } from '../shared/UI';
import { academyStats } from '../../data/index';

export default function AcademyHero() {
  const { theme, t } = useApp();
  const h = t.academy.hero;

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BlobBackground theme={theme} />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-sm font-medium mb-8"
        >
          <Sparkles size={14} />
          {h.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          {h.h1}{' '}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
            {h.h2}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {h.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <CTAButton primary theme={theme} onClick={() => scrollTo('#courses')}>
            <span className="flex items-center gap-2">
              <BookOpen size={16} /> {h.cta1}
            </span>
          </CTAButton>
          <CTAButton theme={theme} onClick={() => scrollTo('#enroll')}>
            <span className="flex items-center gap-2">
              {h.cta2} <ArrowRight size={16} />
            </span>
          </CTAButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {academyStats.map((stat, i) => (
            <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
              <div className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-slate-400 text-xs mt-1">{h.stats[i] || stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Learning path illustration */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-2xl shadow-violet-500/10">
            <div className="flex items-center justify-between mb-4">
              <div className="text-white font-semibold text-sm">{h.courseTitle}</div>
              <span className="text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2.5 py-1 rounded-full">{h.courseStatus}</span>
            </div>
            {/* Progress bar */}
            <div className="h-2 bg-white/5 rounded-full mb-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '68%' }}
                transition={{ duration: 1.2, delay: 1.2, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['HTML/CSS', 'JavaScript', 'React', 'Node.js'].map((m, i) => (
                <div key={m} className={`p-2 rounded-lg text-center text-xs font-medium ${
                  i < 2 ? 'bg-violet-500/30 text-violet-300 border border-violet-500/40'
                        : i === 2 ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                        : 'bg-white/5 text-slate-500 border border-white/10'
                }`}>
                  {m}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -inset-4 bg-gradient-to-r from-violet-500/10 via-transparent to-pink-500/10 rounded-3xl blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
