import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { academyTestimonials } from '../../data/index';
import { SectionTitle, AnimatedCard, GlassCard, StarsRating } from '../shared/UI';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function AcademyTestimonials() {
  const { theme, t } = useApp();
  const ts = t.academy.testimonials;
  const items = ts.items;
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + academyTestimonials.length) % academyTestimonials.length);
  const next = () => setCurrent((c) => (c + 1) % academyTestimonials.length);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          label={ts.label}
          title={ts.title}
          subtitle={ts.subtitle}
          theme={theme}
        />

        <AnimatedCard key={current}>
          <GlassCard theme={theme} className="p-8 md:p-12 text-center">
            <Quote size={36} className="text-violet-500/40 mx-auto mb-6" />
            <p className="text-slate-300 text-lg leading-relaxed mb-8 italic">
              "{items[current]?.text || academyTestimonials[current].text}"
            </p>
            <div className="flex flex-col items-center gap-3">
              <img
                src={academyTestimonials[current].avatar}
                alt={academyTestimonials[current].name}
                className="w-14 h-14 rounded-full object-cover border-2 border-violet-500/50"
              />
              <div>
                <div className="text-white font-bold">{academyTestimonials[current].name}</div>
                <div className="text-slate-400 text-sm">{items[current]?.role || academyTestimonials[current].role}</div>
              </div>
              <StarsRating rating={academyTestimonials[current].rating} />
            </div>
          </GlassCard>
        </AnimatedCard>

        <div className="flex items-center justify-center gap-4 mt-8">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={prev}
            className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer">
            <ChevronLeft size={18} />
          </motion.button>
          <div className="flex gap-2">
            {academyTestimonials.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${i === current ? 'bg-violet-400 w-6' : 'bg-white/20'}`} />
            ))}
          </div>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={next}
            className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer">
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
