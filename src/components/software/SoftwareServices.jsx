import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SectionTitle, AnimatedCard, GlassCard } from '../shared/UI';

const colorMap = {
  sky:    { bg: 'bg-rose-500/20',    border: 'border-rose-500/30',    text: 'text-rose-400'    },
  indigo: { bg: 'bg-red-500/20',     border: 'border-red-500/30',     text: 'text-red-400'     },
  cyan:   { bg: 'bg-amber-500/20',   border: 'border-amber-500/30',   text: 'text-amber-400'   },
  blue:   { bg: 'bg-rose-600/20',    border: 'border-rose-600/30',    text: 'text-rose-400'    },
  violet: { bg: 'bg-red-600/20',     border: 'border-red-600/30',     text: 'text-red-400'     },
  teal:   { bg: 'bg-amber-600/20',   border: 'border-amber-600/30',   text: 'text-amber-400'   },
};

export default function SoftwareServices() {
  const { theme, t, catalog, lang } = useApp();
  const s = t.software.services;
  const softwareServices = catalog.services;

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={s.label}
          title={s.title}
          subtitle={s.subtitle}
          theme={theme}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {softwareServices.map((service, i) => {
            const Icon = Icons[service.icon] || Icons.Code2;
            const c = colorMap[service.color] || colorMap.sky;
            const txt = s.items[i] || { title: service.title, description: service.description };
            return (
              <AnimatedCard key={service.id} delay={i * 0.1}>
                <GlassCard theme={theme} className="p-6 group h-full">
                  <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} className={c.text} />
                  </div>
                  <h3 className="text-stone-900 font-extrabold text-lg mb-2">{txt.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-4">{txt.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {service.technologies.map((tech) => (
                      <span key={tech} className={`text-xs px-2.5 py-1 rounded-full ${theme.badge}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
