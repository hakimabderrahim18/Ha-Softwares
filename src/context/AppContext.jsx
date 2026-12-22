import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations } from '../data/translations';
import {
  softwareServices as defaultServices,
  softwareProjects as defaultProjects,
  academyCourses as defaultCourses,
  storeProducts as defaultProducts,
} from '../data/index';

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
  const [catalog, setCatalog] = useState({
    services: defaultServices,
    projects: defaultProjects,
    courses: defaultCourses,
    products: defaultProducts,
  });

  const refreshCatalog = useCallback(async () => {
    const apiBase = import.meta.env.VITE_API_BASE_URL || '';
    try {
      const res = await fetch(`${apiBase}/api/catalog`);
      if (res.ok) {
        const data = await res.json();
        setCatalog({
          services: data.services?.length ? data.services : defaultServices,
          projects: data.projects?.length ? data.projects : defaultProjects,
          courses: data.courses?.length ? data.courses : defaultCourses,
          products: data.products?.length ? data.products : defaultProducts,
        });
      }
    } catch {
      // Keep default fallback catalog offline
    }
  }, []);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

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
      ? 'from-rose-800'
      : isStore
      ? 'from-red-800'
      : 'from-amber-700',
    gradientTo: isSoftware
      ? 'to-red-950'
      : isStore
      ? 'to-rose-950'
      : 'to-rose-900',
    gradientText: isSoftware
      ? 'bg-gradient-to-r from-rose-900 via-red-800 to-rose-700 bg-clip-text text-transparent'
      : isStore
      ? 'bg-gradient-to-r from-red-900 via-rose-800 to-amber-700 bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-amber-800 via-rose-900 to-red-950 bg-clip-text text-transparent',
    btnPrimary: isSoftware
      ? 'bg-gradient-to-r from-rose-800 via-red-900 to-rose-950 text-white hover:shadow-rose-950/30 border border-rose-800/40 shadow-lg shadow-rose-950/15'
      : isStore
      ? 'bg-gradient-to-r from-red-800 via-rose-900 to-amber-800 text-white hover:shadow-rose-950/30 border border-amber-600/40 shadow-lg shadow-red-950/15'
      : 'bg-gradient-to-r from-amber-700 via-rose-800 to-red-900 text-white hover:shadow-amber-950/30 border border-amber-500/40 shadow-lg shadow-amber-950/15',
    btnOutline: isSoftware
      ? 'border-2 border-rose-800 text-rose-900 hover:bg-rose-800 hover:text-white font-semibold'
      : isStore
      ? 'border-2 border-red-800 text-red-900 hover:bg-red-800 hover:text-white font-semibold'
      : 'border-2 border-amber-700 text-amber-900 hover:bg-amber-700 hover:text-white font-semibold',
    accent: isSoftware ? 'rose-800' : isStore ? 'red-800' : 'amber-700',
    blob1: isSoftware ? 'bg-rose-900/15' : isStore ? 'bg-red-900/15' : 'bg-amber-800/15',
    blob2: isSoftware ? 'bg-red-900/15' : isStore ? 'bg-amber-800/15' : 'bg-rose-900/15',
    blob3: isSoftware ? 'bg-amber-800/10' : isStore ? 'bg-rose-900/10' : 'bg-red-900/10',
    badge: isSoftware
      ? 'bg-rose-900/10 text-rose-900 border border-rose-900/25 font-bold shadow-sm'
      : isStore
      ? 'bg-red-900/10 text-red-900 border border-red-900/25 font-bold shadow-sm'
      : 'bg-amber-900/10 text-amber-900 border border-amber-900/25 font-bold shadow-sm',
    cardBorder: isSoftware
      ? 'border-rose-900/15'
      : isStore
      ? 'border-red-900/15'
      : 'border-amber-900/15',
    cardHover: isSoftware
      ? 'hover:border-rose-800/40 hover:shadow-xl hover:shadow-rose-950/10'
      : isStore
      ? 'hover:border-red-800/40 hover:shadow-xl hover:shadow-red-950/10'
      : 'hover:border-amber-700/40 hover:shadow-xl hover:shadow-amber-950/10',
    glow: isSoftware
      ? 'shadow-rose-950/10'
      : isStore
      ? 'shadow-red-950/10'
      : 'shadow-amber-950/10',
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
        catalog,
        refreshCatalog,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
