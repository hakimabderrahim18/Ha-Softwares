import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import Navbar from './Navbar';
import Footer from './Footer';
import { WhatsAppIcon } from '../shared/SocialIcons';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function Layout({ children }) {
  const { brand, isRTL } = useApp();

  const whatsappMessage = encodeURIComponent('Hello HA Group! I would like to inquire about your services and software products.');
  const whatsappUrl = `https://wa.me/213797060052?text=${whatsappMessage}`;

  return (
    <div className={`min-h-screen bg-[#FAF6F0] text-stone-900 overflow-x-hidden w-full max-w-full relative ${isRTL ? 'text-right' : 'text-left'}`}>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={brand}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />

      {/* Floating WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`fixed bottom-6 ${isRTL ? 'left-6' : 'right-6'} z-50 flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl shadow-emerald-500/50 border border-emerald-400/40 cursor-pointer group`}
        aria-label="WhatsApp Contact"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <WhatsAppIcon size={24} className="text-white fill-white" />
        <span className="hidden sm:inline font-bold text-sm tracking-wide">
          {isRTL ? 'تواصل عبر واتساب' : 'WhatsApp'}
        </span>
      </motion.a>
    </div>
  );
}
