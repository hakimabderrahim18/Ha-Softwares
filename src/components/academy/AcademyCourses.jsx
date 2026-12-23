import { motion } from 'framer-motion';
import { Clock, BarChart2, Star, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SectionTitle, AnimatedCard } from '../shared/UI';

const levelColors = {
  green:  'bg-green-500/20 text-green-400 border-green-500/30',
  yellow: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  red:    'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function AcademyCourses() {
  const { theme, t, catalog, lang } = useApp();
  const cs = t.academy.courses;
  const academyCourses = catalog.courses;

  return (
    <section id="courses" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F4EFE6]/70">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={cs.label}
          title={cs.title}
          subtitle={cs.subtitle}
          theme={theme}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {academyCourses.map((course, i) => {
            const txt = cs.items[i] || { title: course.title, description: course.description, level: course.level };
            return (
            <AnimatedCard key={course.id} delay={i * 0.1}>
              <div className={`group bg-white/85 border ${theme.cardBorder} ${theme.cardHover} rounded-2xl overflow-hidden h-full flex flex-col shadow-xl shadow-stone-950/5 transition-all duration-300`}>
                <div className="relative overflow-hidden h-44">
                  <img src={course.image} alt={txt.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border bg-stone-900/75 backdrop-blur-sm ${levelColors[course.levelColor]}`}>
                      {txt.level}
                    </span>
                    <div className="flex items-center gap-1 text-amber-300 font-bold text-xs bg-stone-900/60 px-2 py-0.5 rounded-full">
                      <Star size={12} className="fill-current" /> {course.rating}
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-stone-900 font-extrabold text-lg mb-2">{txt.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed flex-1 mb-4">{txt.description}</p>

                  <div className="flex items-center gap-4 text-stone-500 font-medium text-xs mb-4">
                    <div className="flex items-center gap-1"><Clock size={12} /> {course.duration}</div>
                    <div className="flex items-center gap-1"><Users size={12} /> {course.students}</div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {course.technologies.map((tech) => (
                      <span key={tech} className={`text-xs px-2 py-0.5 rounded-full ${theme.badge}`}>{tech}</span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => document.querySelector('#enroll')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold ${theme.btnPrimary} transition-all cursor-pointer`}
                  >
                    {cs.enrollNow}
                  </motion.button>
                </div>
              </div>
            </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
