import { motion } from 'framer-motion';
import { Search, ShoppingBag, Tag, Sparkles, Filter, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function StoreHero({ searchTerm, setSearchTerm, activeCategory, setActiveCategory, categories }) {
  const { theme, t } = useApp();
  const st = t.store.hero;

  return (
    <section id="store-hero" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Glow blobs */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 ${theme.blob1} rounded-full blur-3xl -z-10`} />
      <div className={`absolute top-1/3 right-10 w-80 h-80 ${theme.blob2} rounded-full blur-3xl -z-10`} />

      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <Sparkles size={14} className="text-emerald-400" />
          <span>{st.badge}</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6"
        >
          {st.h1} <span className={theme.gradientText}>{st.h2}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto mb-10"
        >
          {st.subtitle}
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative max-w-2xl mx-auto mb-8"
        >
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-emerald-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={st.searchPlaceholder}
              className="w-full bg-slate-900/80 backdrop-blur-xl border-2 border-emerald-500/30 focus:border-emerald-500 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-slate-400 shadow-xl shadow-emerald-500/10 focus:outline-none transition-all text-sm sm:text-base"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 text-slate-400 hover:text-white text-xs bg-white/10 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </div>
        </motion.div>

        {/* Categories Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeCategory === 'All'
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <Filter size={13} />
            {st.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeCategory === cat
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Tag size={13} />
              {cat}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
