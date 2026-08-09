import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { careerFeatures } from '../../data/index';
import { SectionTitle, AnimatedCard, GlassCard, CTAButton } from '../shared/UI';
import { ArrowRight } from 'lucide-react';

export default function AcademyCareer() {
  const { theme, t } = useApp();
  const ca = t.academy.career;

  return (
    <section id="career" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={ca.label}
          title={ca.title}
          subtitle={ca.subtitle}
          theme={theme}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {careerFeatures.map((feat, i) => {
            const Icon = Icons[feat.icon] || Icons.Star;
            const fTxt = ca.features[i] || { title: feat.title, desc: feat.desc };
            return (
              <AnimatedCard key={feat.title} delay={i * 0.1}>
                <GlassCard theme={theme} className="p-6 group h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{fTxt.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{fTxt.desc}</p>
                </GlassCard>
              </AnimatedCard>
            );
          })}
        </div>

        {/* Success stories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`bg-gradient-to-r ${theme.gradientFrom} ${theme.gradientTo} p-px rounded-2xl`}
        >
          <div className="bg-slate-900 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {ca.graduatesTitle}
                </h3>
                <p className="text-slate-400 mb-6">{ca.graduatesDesc}</p>
                <CTAButton primary theme={theme} onClick={() => document.querySelector('#enroll')?.scrollIntoView({ behavior: 'smooth' })}>
                  <span className="flex items-center gap-2">{ca.joinBtn} <ArrowRight size={16} /></span>
                </CTAButton>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {['Startup', 'Tech Corp', 'Agency', 'Freelance', 'Fintech', 'Gov'].map((company) => (
                  <div key={company} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-slate-300 font-semibold text-sm">{company}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
