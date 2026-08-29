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
    primary: isSoftware ? 'rose' : isStore ? 'red' : 'amber',
    secondary: isSoftware ? 'red' : isStore ? 'amber' : 'rose',
    gradientFrom: isSoftware
      ? 'from-rose-700'
      : isStore
      ? 'from-red-700'
      : 'from-amber-600',
    gradientTo: isSoftware
      ? 'to-red-900'
      : isStore
      ? 'to-rose-900'
      : 'to-rose-800',
    gradientText: isSoftware
      ? 'bg-gradient-to-r from-rose-400 via-red-500 to-amber-400 bg-clip-text text-transparent'
      : isStore
      ? 'bg-gradient-to-r from-red-400 via-rose-500 to-amber-300 bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-amber-300 via-rose-400 to-red-500 bg-clip-text text-transparent',
    btnPrimary: isSoftware
      ? 'bg-gradient-to-r from-rose-700 via-red-800 to-rose-900 text-white hover:shadow-rose-900/50 border border-rose-500/30 shadow-lg shadow-rose-950/40'
      : isStore
      ? 'bg-gradient-to-r from-red-700 via-rose-800 to-amber-700 text-white hover:shadow-rose-900/50 border border-amber-500/30 shadow-lg shadow-red-950/40'
      : 'bg-gradient-to-r from-amber-600 via-rose-700 to-red-800 text-white hover:shadow-amber-900/50 border border-amber-400/30 shadow-lg shadow-amber-950/40',
    btnOutline: isSoftware
      ? 'border-2 border-rose-600 text-rose-300 hover:bg-rose-700 hover:text-white'
      : isStore
      ? 'border-2 border-rose-500 text-rose-300 hover:bg-rose-600 hover:text-white'
      : 'border-2 border-amber-500 text-amber-300 hover:bg-amber-600 hover:text-white',
    accent: isSoftware ? 'rose-600' : isStore ? 'red-600' : 'amber-500',
    blob1: isSoftware ? 'bg-rose-900/40' : isStore ? 'bg-red-900/40' : 'bg-amber-900/35',
    blob2: isSoftware ? 'bg-red-950/50' : isStore ? 'bg-amber-900/30' : 'bg-rose-950/45',
    blob3: isSoftware ? 'bg-amber-800/25' : isStore ? 'bg-rose-950/40' : 'bg-red-950/40',
    badge: isSoftware
      ? 'bg-rose-950/70 text-rose-300 border border-rose-600/40 shadow-sm'
      : isStore
      ? 'bg-red-950/70 text-red-300 border border-red-500/40 shadow-sm'
      : 'bg-amber-950/70 text-amber-300 border border-amber-500/40 shadow-sm',
    cardBorder: isSoftware
      ? 'border-rose-900/40'
      : isStore
      ? 'border-red-900/40'
      : 'border-amber-900/40',
    cardHover: isSoftware
      ? 'hover:border-rose-500/50'
      : isStore
      ? 'hover:border-red-500/50'
      : 'hover:border-amber-500/50',
    glow: isSoftware
      ? 'shadow-rose-900/30'
      : isStore
      ? 'shadow-red-900/30'
      : 'shadow-amber-900/30',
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
