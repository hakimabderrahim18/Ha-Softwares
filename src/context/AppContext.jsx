import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const AppContext = createContext();

export const BRANDS = {
  SOFTWARE: 'software',
  ACADEMY: 'academy',
  STORE: 'store',
};

export function AppProvider({ children }) {
  const [brand, setBrand] = useState(BRANDS.SOFTWARE);
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const isAr = lang === 'ar';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.body.style.fontFamily = isAr
      ? "'Tajawal', sans-serif"
      : "'Inter', sans-serif";
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === 'en' ? 'ar' : 'en'));
  const isRTL = lang === 'ar';
  const t = translations[lang];

  const toggleBrand = () =>
    setBrand((b) =>
      b === BRANDS.SOFTWARE
        ? BRANDS.ACADEMY
        : b === BRANDS.ACADEMY
        ? BRANDS.STORE
        : BRANDS.SOFTWARE
    );

  const toggleDarkMode = () => setDarkMode((d) => !d);

  const isSoftware = brand === BRANDS.SOFTWARE;
  const isStore = brand === BRANDS.STORE;
  const isAcademy = brand === BRANDS.ACADEMY;

  const theme = {
    primary: isSoftware ? 'sky' : isStore ? 'emerald' : 'violet',
    secondary: isSoftware ? 'indigo' : isStore ? 'teal' : 'pink',
    gradientFrom: isSoftware
      ? 'from-sky-500'
      : isStore
      ? 'from-emerald-500'
      : 'from-violet-500',
    gradientTo: isSoftware
      ? 'to-indigo-600'
      : isStore
      ? 'to-teal-600'
      : 'to-pink-600',
    gradientText: isSoftware
      ? 'bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent'
      : isStore
      ? 'bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent',
    btnPrimary: isSoftware
      ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:shadow-sky-500/25'
      : isStore
      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-emerald-500/25'
      : 'bg-gradient-to-r from-violet-500 to-pink-600 text-white hover:shadow-violet-500/25',
    btnOutline: isSoftware
      ? 'border-2 border-sky-500 text-sky-400 hover:bg-sky-500 hover:text-white'
      : isStore
      ? 'border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white'
      : 'border-2 border-violet-500 text-violet-400 hover:bg-violet-500 hover:text-white',
    accent: isSoftware ? 'sky-500' : isStore ? 'emerald-500' : 'violet-500',
    blob1: isSoftware ? 'bg-sky-500/30' : isStore ? 'bg-emerald-500/30' : 'bg-violet-500/30',
    blob2: isSoftware ? 'bg-indigo-500/30' : isStore ? 'bg-teal-500/30' : 'bg-pink-500/30',
    blob3: isSoftware ? 'bg-cyan-500/20' : isStore ? 'bg-green-500/20' : 'bg-fuchsia-500/20',
    badge: isSoftware
      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
      : isStore
      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
      : 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
    cardBorder: isSoftware
      ? 'border-sky-500/20'
      : isStore
      ? 'border-emerald-500/20'
      : 'border-violet-500/20',
    cardHover: isSoftware
      ? 'hover:border-sky-500/50'
      : isStore
      ? 'hover:border-emerald-500/50'
      : 'hover:border-violet-500/50',
    glow: isSoftware
      ? 'shadow-sky-500/20'
      : isStore
      ? 'shadow-emerald-500/20'
      : 'shadow-violet-500/20',
  };

  return (
    <AppContext.Provider
      value={{
        brand,
        setBrand,
        toggleBrand,
        darkMode,
        toggleDarkMode,
        isSoftware,
        isStore,
        isAcademy,
        theme,
        lang,
        toggleLang,
        isRTL,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
