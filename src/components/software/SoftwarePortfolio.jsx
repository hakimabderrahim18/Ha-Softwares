import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { SectionTitle, AnimatedCard } from '../shared/UI';
import { ExternalLink } from 'lucide-react';

export default function SoftwarePortfolio() {
  const { theme, t, catalog, lang } = useApp();
  const p = t.software.portfolio;
  const softwareProjects = catalog.projects;

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F4EFE6]/70">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={p.label}
          title={p.title}
          subtitle={p.subtitle}
          theme={theme}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {softwareProjects.map((project, i) => {
            const txt = p.items[i] || { title: project.title, description: project.description, category: project.category };
            return (
            <AnimatedCard key={project.id} delay={i * 0.1}>
              <div className={`group bg-white/80 border ${theme.cardBorder} ${theme.cardHover} rounded-2xl overflow-hidden shadow-xl shadow-stone-950/5 transition-all duration-300 h-full flex flex-col`}>
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={txt.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
                  <span className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${theme.badge}`}>
                    {txt.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-stone-900 font-extrabold text-lg mb-2">{txt.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed flex-1 mb-4">{txt.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-rose-900/10 text-stone-700 font-medium border border-rose-900/20 px-2.5 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <motion.a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${theme.btnPrimary} transition-all cursor-pointer`}
                  >
                    {p.viewProject} <ExternalLink size={14} />
                  </motion.a>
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
