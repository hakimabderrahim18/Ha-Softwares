import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { CTAButton } from '../shared/UI';
import { ArrowRight, GraduationCap } from 'lucide-react';

export default function AcademyCTA() {
  const { theme, t } = useApp();
  const c = t.academy.cta;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} opacity-10`} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center mx-auto mb-6`}>
            <GraduationCap size={28} className="text-white" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-stone-900 mb-6">
            {c.title1}{' '}
            <span className={theme.gradientText}>{c.title2}</span>
          </h2>
          <p className="text-stone-600 text-lg mb-10 max-w-2xl mx-auto">{c.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton primary theme={theme} onClick={() => document.querySelector('#enroll')?.scrollIntoView({ behavior: 'smooth' })}>
              <span className="flex items-center gap-2">{c.btn1} <ArrowRight size={16} /></span>
            </CTAButton>
            <CTAButton theme={theme} onClick={() => document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' })}>
              {c.btn2}
            </CTAButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
