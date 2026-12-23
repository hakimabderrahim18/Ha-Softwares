import { motion } from 'framer-motion';
import { CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { curriculumModules, instructors } from '../../data/index';
import { SectionTitle, AnimatedCard, GlassCard } from '../shared/UI';

export default function AcademyCurriculum() {
  const { theme, t } = useApp();
  const cur = t.academy.curriculum;

  return (
    <section id="curriculum" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={cur.label}
          title={cur.title}
          subtitle={cur.subtitle}
          theme={theme}
        />

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Modules Timeline */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {curriculumModules.map((mod, i) => {
                const mTxt = cur.modules[i] || { title: mod.title, topics: mod.topics };
                return (
                <AnimatedCard key={mod.id} delay={i * 0.08}>
                  <GlassCard theme={theme} className="p-5 group">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                        {mod.id}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-stone-900 font-extrabold">{mTxt.title}</h3>
                          <span className="flex items-center gap-1 text-stone-500 font-medium text-xs">
                            <Clock size={11} /> {mod.duration}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {mTxt.topics.map((topic) => (
                            <span key={topic} className="flex items-center gap-1 text-xs text-stone-600">
                              <CheckCircle2 size={10} className="text-rose-700" /> {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </AnimatedCard>
                );
              })}
            </div>
          </div>

          {/* Instructors */}
          <div>
            <h3 className="text-stone-900 font-extrabold text-xl mb-6">{cur.instructorsTitle}</h3>
            <div className="space-y-4">
              {instructors.map((inst, i) => {
                const iTxt = cur.instructors[i] || { role: inst.role, exp: inst.exp };
                return (
                <AnimatedCard key={inst.name} delay={i * 0.1}>
                  <GlassCard theme={theme} className="p-5">
                    <div className="flex items-center gap-4">
                      <img src={inst.avatar} alt={inst.name} className="w-14 h-14 rounded-xl object-cover" />
                      <div>
                        <div className="text-stone-900 font-extrabold text-sm">{inst.name}</div>
                        <div className="text-stone-600 text-xs">{iTxt.role}</div>
                        <div className={`text-xs font-semibold mt-1 ${theme.gradientText}`}>{iTxt.exp}</div>
                      </div>
                    </div>
                  </GlassCard>
                </AnimatedCard>
                );
              })}
            </div>

            {/* Student projects */}
            <div className="mt-8">
              <h3 className="text-stone-900 font-extrabold text-xl mb-4">{cur.projectsTitle}</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&q=80',
                  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&q=80',
                  'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&q=80',
                  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&q=80',
                ].map((src, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="rounded-xl overflow-hidden aspect-video"
                  >
                    <img src={src} alt="Student project" className="w-full h-full object-cover" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
