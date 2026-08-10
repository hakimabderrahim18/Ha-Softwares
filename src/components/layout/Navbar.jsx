import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Code2, GraduationCap, ShoppingBag, Languages } from 'lucide-react';
import { useApp, BRANDS } from '../../context/AppContext';
import { softwareNav, academyNav, storeNav } from '../../data/index';

export default function Navbar() {
  const { brand, setBrand, darkMode, toggleDarkMode, isSoftware, isStore, theme, t, toggleLang } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLabels = isSoftware ? t.software.nav : isStore ? t.store.nav : t.academy.nav;
  const navHrefs = (isSoftware ? softwareNav : isStore ? storeNav : academyNav).map((l) => l.href);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 max-w-full overflow-hidden ${
          scrolled
            ? 'bg-slate-900/90 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.03 }} className="flex items-center gap-2 cursor-pointer shrink-0">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center`}>
                <span className="text-white font-bold text-sm">HA</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-bold text-sm">HA Group</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={brand}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className={`text-xs font-medium ${theme.gradientText}`}
                  >
                    {isSoftware ? t.navbar.softwares : isStore ? t.navbar.store : t.navbar.academie}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={brand}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-1"
                >
                  {navLabels.map((label, i) => (
                    <button
                      key={label}
                      onClick={() => handleNavClick(navHrefs[i])}
                      className="px-4 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-200 cursor-pointer"
                    >
                      {label}
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Brand Toggle */}
              <div className="hidden sm:flex items-center bg-white/10 rounded-xl p-1 backdrop-blur-sm border border-white/10">
                <button
                  onClick={() => setBrand(BRANDS.SOFTWARE)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    isSoftware
                      ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Code2 size={13} />
                  {t.navbar.softwares}
                </button>
                <button
                  onClick={() => setBrand(BRANDS.ACADEMY)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    brand === BRANDS.ACADEMY
                      ? 'bg-gradient-to-r from-violet-500 to-pink-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <GraduationCap size={13} />
                  {t.navbar.academie}
                </button>
                <button
                  onClick={() => setBrand(BRANDS.STORE)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    isStore
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <ShoppingBag size={13} />
                  {t.navbar.store}
                </button>
              </div>

              {/* Dark mode toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleDarkMode}
                className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </motion.button>

              {/* Language toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleLang}
                className="h-9 px-3 rounded-xl bg-white/10 border border-white/10 flex items-center gap-1.5 text-slate-300 hover:text-white hover:bg-white/20 transition-all cursor-pointer text-xs font-bold"
              >
                <Languages size={14} />
                {t.navbar.langLabel}
              </motion.button>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 cursor-pointer"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 shadow-2xl md:hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {/* Mobile brand toggle */}
              <div className="flex gap-1.5 mb-4 p-1 bg-white/5 rounded-xl">
                <button
                  onClick={() => { setBrand(BRANDS.SOFTWARE); setMobileOpen(false); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isSoftware ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  <Code2 size={13} /> {t.navbar.softwares}
                </button>
                <button
                  onClick={() => { setBrand(BRANDS.ACADEMY); setMobileOpen(false); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    brand === BRANDS.ACADEMY ? 'bg-gradient-to-r from-violet-500 to-pink-600 text-white' : 'text-slate-400'
                  }`}
                >
                  <GraduationCap size={13} /> {t.navbar.academie}
                </button>
                <button
                  onClick={() => { setBrand(BRANDS.STORE); setMobileOpen(false); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isStore ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white' : 'text-slate-400'
                  }`}
                >
                  <ShoppingBag size={13} /> {t.navbar.store}
                </button>
              </div>
              {navLabels.map((label, i) => (
                <button
                  key={label}
                  onClick={() => handleNavClick(navHrefs[i])}
                  className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
                >
                  {label}
                </button>
              ))}
              {/* Mobile lang toggle */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-2 w-full px-4 py-3 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer text-sm font-semibold mt-1"
              >
                <Languages size={16} /> {t.navbar.langLabel === 'AR' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
