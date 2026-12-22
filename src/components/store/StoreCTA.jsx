import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GlassCard } from '../shared/UI';
import { WhatsAppIcon } from '../shared/SocialIcons';

export default function StoreCTA() {
  const { theme, t } = useApp();

  const handleCustomRequest = () => {
    const message = `Hello HA Group! I would like to request a custom software product build or modification.`;
    const whatsappUrl = `https://wa.me/213797060052?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="store-contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <GlassCard theme={theme} className="p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
              <ShoppingBag size={28} className="text-white" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mb-4">
              Need a Custom Product or Tailored Feature?
            </h2>

            <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              We can customize any of our scripts or build a brand-new digital product tailored specifically to your business requirements.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCustomRequest}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <WhatsAppIcon size={18} />
                <span>Contact Us on WhatsApp</span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:hakimaitabderrahim18@gmail.com"
                className="w-full sm:w-auto px-8 py-4 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-800 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5"
              >
                <MessageSquare size={16} />
                <span>Send Email Inquiry</span>
              </motion.a>
            </div>
          </motion.div>
        </GlassCard>
      </div>
    </section>
  );
}
