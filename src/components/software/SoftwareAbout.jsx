import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { softwareTechStack, softwareProcess, softwareStats } from '../../data/index';
import { SectionTitle, AnimatedCard, GlassCard, StatCard } from '../shared/UI';
import { CheckCircle2, Target, Eye, Heart } from 'lucide-react';

export default function SoftwareAbout() {
  const { theme, t } = useApp();
  const a = t.software.about;

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-24">

        {/* Mission & Vision */}
        <div>
          <SectionTitle
            label={a.label}
            title={a.title}
            subtitle={a.subtitle}
            theme={theme}
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { Icon: Target, ...a.mission },
              { Icon: Eye, ...a.vision },
              { Icon: Heart, ...a.values },
            ].map(({ Icon, title, text }, i) => (
              <AnimatedCard key={title} delay={i * 0.1}>
                <GlassCard theme={theme} className="p-6 text-center">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center mx-auto mb-4`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
                </GlassCard>
              </AnimatedCard>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {softwareStats.map((stat, i) => (
            <StatCard key={stat.label} value={stat.value} label={a.stats[i] || stat.label} delay={i * 0.1} theme={theme} />
          ))}
        </div>

        {/* Tech Stack */}
        <div>
          <SectionTitle label={a.techLabel} title={a.techTitle} theme={theme} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {softwareTechStack.map((group, i) => (
              <AnimatedCard key={group.category} delay={i * 0.1}>
                <GlassCard theme={theme} className="p-4">
                  <h4 className={`text-sm font-bold mb-3 ${theme.gradientText}`}>{a.techCategories[i] || group.category}</h4>
                  <ul className="space-y-1.5">
                    {group.techs.map((tech) => (
                      <li key={tech} className="flex items-center gap-2 text-slate-300 text-sm">
                        <CheckCircle2 size={12} className="text-green-400 shrink-0" />
                        {tech}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </AnimatedCard>
            ))}
          </div>
        </div>

        {/* Process */}
        <div>
          <SectionTitle label={a.processLabel} title={a.processTitle} subtitle={a.processSubtitle} theme={theme} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softwareProcess.map((step, i) => {
              const pTxt = a.process[i] || step;
              return (
                <AnimatedCard key={step.step} delay={i * 0.1}>
                  <GlassCard theme={theme} className="p-6 group">
                    <div className={`text-5xl font-black mb-3 ${theme.gradientText} opacity-30 group-hover:opacity-60 transition-opacity`}>
                      {step.step}
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{pTxt.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{pTxt.desc}</p>
                  </GlassCard>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
