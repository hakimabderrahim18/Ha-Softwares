import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BlobBackground, CTAButton } from '../shared/UI';

export default function SoftwareHero() {
  const { theme, t } = useApp();
  const h = t.software.hero;

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BlobBackground theme={theme} />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-sm font-medium mb-8"
        >
          <Sparkles size={14} />
          Premium Software Development Agency
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          We Build{' '}
          <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Smart Digital
          </span>
          <br />Solutions
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Custom web, mobile and software solutions for modern businesses.
          We turn your ideas into powerful digital products.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <CTAButton primary theme={theme} onClick={() => scrollTo('#contact')}>
            <span className="flex items-center gap-2">
              {h.cta1} <ArrowRight size={16} />
            </span>
          </CTAButton>
          <CTAButton theme={theme} onClick={() => scrollTo('#portfolio')}>
            <span className="flex items-center gap-2">
              <Play size={14} className="fill-current" /> {h.cta2}
            </span>
          </CTAButton>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { value: '150+', label: h.stats[0] },
            { value: '98%', label: h.stats[1] },
            { value: '50+', label: h.stats[2] },
            { value: '8 Yrs', label: h.stats[3] },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
              <div className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-slate-400 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Dashboard illustration */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-16 relative max-w-4xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-2xl shadow-sky-500/10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <div className="ml-4 flex-1 bg-white/5 rounded-md h-5" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1 space-y-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className={`h-8 rounded-lg ${i === 1 ? 'bg-sky-500/30' : 'bg-white/5'}`} />
                ))}
              </div>
              <div className="col-span-2 space-y-2">
                <div className="grid grid-cols-3 gap-2">
                  {['bg-sky-500/20', 'bg-indigo-500/20', 'bg-cyan-500/20'].map((c, i) => (
                    <div key={i} className={`h-20 rounded-xl ${c} border border-white/5`} />
                  ))}
                </div>
                <div className="h-28 bg-white/5 rounded-xl border border-white/5 p-3">
                  <div className="flex items-end gap-1 h-full">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((barH, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-sky-500 to-indigo-500 opacity-80"
                        style={{ height: `${barH}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-sky-500/10 via-transparent to-indigo-500/10 rounded-3xl blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
