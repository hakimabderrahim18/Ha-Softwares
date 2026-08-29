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
            ? 'bg-[#FAF6F0]/90 backdrop-blur-xl border-b border-rose-950/10 shadow-lg shadow-stone-950/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.03 }} className="flex items-center gap-2 cursor-pointer shrink-0">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center shadow-md shadow-rose-950/20`}>
                <span className="text-white font-bold text-sm">HA</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-stone-900 font-extrabold text-sm tracking-tight">HA Group</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={brand}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className={`text-xs font-bold ${theme.gradientText}`}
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
                      className="px-4 py-2 text-sm font-medium text-stone-700 hover:text-stone-950 rounded-lg hover:bg-stone-200/60 transition-all duration-200 cursor-pointer"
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
              <div className="hidden sm:flex items-center bg-stone-200/70 rounded-xl p-1 backdrop-blur-sm border border-stone-300/80">
                <button
                  onClick={() => setBrand(BRANDS.SOFTWARE)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                    isSoftware
                      ? 'bg-gradient-to-r from-rose-800 via-red-900 to-rose-950 text-white shadow-md'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  <Code2 size={13} />
                  {t.navbar.softwares}
                </button>
                <button
                  onClick={() => setBrand(BRANDS.ACADEMY)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                    brand === BRANDS.ACADEMY
                      ? 'bg-gradient-to-r from-amber-700 via-rose-800 to-red-900 text-white shadow-md'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  <GraduationCap size={13} />
                  {t.navbar.academie}
                </button>
                <button
                  onClick={() => setBrand(BRANDS.STORE)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                    isStore
                      ? 'bg-gradient-to-r from-red-800 via-rose-900 to-amber-800 text-white shadow-md'
                      : 'text-stone-600 hover:text-stone-950'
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
                className="w-9 h-9 rounded-xl bg-stone-200/70 border border-stone-300/80 flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-300/80 transition-all cursor-pointer"
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </motion.button>

              {/* Language toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleLang}
                className="h-9 px-3 rounded-xl bg-stone-200/70 border border-stone-300/80 flex items-center gap-1.5 text-stone-700 hover:text-stone-950 hover:bg-stone-300/80 transition-all cursor-pointer text-xs font-bold"
              >
                <Languages size={14} />
                {t.navbar.langLabel}
              </motion.button>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-9 h-9 rounded-xl bg-stone-200/70 border border-stone-300/80 flex items-center justify-center text-stone-700 cursor-pointer"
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
            className="fixed top-16 left-0 right-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-xl border-b border-rose-950/10 shadow-2xl md:hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {/* Mobile brand toggle */}
              <div className="flex gap-1.5 mb-4 p-1 bg-stone-200/70 rounded-xl border border-stone-300/80">
                <button
                  onClick={() => { setBrand(BRANDS.SOFTWARE); setMobileOpen(false); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isSoftware ? 'bg-gradient-to-r from-rose-800 via-red-900 to-rose-950 text-white' : 'text-stone-600'
                  }`}
                >
                  <Code2 size={13} /> {t.navbar.softwares}
                </button>
                <button
                  onClick={() => { setBrand(BRANDS.ACADEMY); setMobileOpen(false); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    brand === BRANDS.ACADEMY ? 'bg-gradient-to-r from-amber-700 via-rose-800 to-red-900 text-white' : 'text-stone-600'
                  }`}
                >
                  <GraduationCap size={13} /> {t.navbar.academie}
                </button>
                <button
                  onClick={() => { setBrand(BRANDS.STORE); setMobileOpen(false); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isStore ? 'bg-gradient-to-r from-red-800 via-rose-900 to-amber-800 text-white' : 'text-stone-600'
                  }`}
                >
                  <ShoppingBag size={13} /> {t.navbar.store}
                </button>
              </div>
              {navLabels.map((label, i) => (
                <button
                  key={label}
                  onClick={() => handleNavClick(navHrefs[i])}
                  className="block w-full text-left px-4 py-3 text-stone-700 font-medium hover:text-stone-950 hover:bg-stone-200/70 rounded-xl transition-all cursor-pointer"
                >
                  {label}
                </button>
              ))}
              {/* Mobile lang toggle */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-2 w-full px-4 py-3 text-stone-700 hover:text-stone-950 hover:bg-stone-200/70 rounded-xl transition-all cursor-pointer text-sm font-semibold mt-1"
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
