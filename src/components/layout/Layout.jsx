import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import Navbar from './Navbar';
import Footer from './Footer';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function Layout({ children }) {
  const { brand, isRTL } = useApp();

  return (
    <div className={`min-h-screen bg-slate-900 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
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
    </div>
  );
}
