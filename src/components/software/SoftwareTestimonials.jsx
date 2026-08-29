import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { softwareTestimonials } from '../../data/index';
import { SectionTitle, AnimatedCard, GlassCard, StarsRating } from '../shared/UI';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function SoftwareTestimonials() {
  const { theme, t } = useApp();
  const ts = t.software.testimonials;
  const [current, setCurrent] = useState(0);
  const items = ts.items;

  const prev = () => setCurrent((c) => (c - 1 + items.length) % items.length);
  const next = () => setCurrent((c) => (c + 1) % items.length);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950/50">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          label={ts.label}
          title={ts.title}
          subtitle={ts.subtitle}
          theme={theme}
        />

        <div className="relative">
          <AnimatedCard key={current}>
            <GlassCard theme={theme} className="p-8 md:p-12 text-center">
              <Quote size={36} className="text-rose-500/40 mx-auto mb-6" />
              <p className="text-stone-700 font-medium text-lg leading-relaxed mb-8 italic">
                "{items[current].text}"
              </p>
              <div className="flex flex-col items-center gap-3">
                <img
                  src={softwareTestimonials[current].avatar}
                  alt={softwareTestimonials[current].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-rose-700/50 shadow-md shadow-rose-950/20"
                />
                <div>
                  <div className="text-stone-900 font-extrabold">{softwareTestimonials[current].name}</div>
                  <div className="text-stone-600 text-sm font-medium">{items[current].role}</div>
                </div>
                <StarsRating rating={softwareTestimonials[current].rating} />
              </div>
            </GlassCard>
          </AnimatedCard>

          {/* Controls */}
          {items.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={prev}
                className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer">
                <ChevronLeft size={18} />
              </motion.button>
              <div className="flex gap-2">
                {items.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${i === current ? 'bg-rose-500 w-6' : 'bg-white/20'}`} />
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={next}
                className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer">
                <ChevronRight size={18} />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
