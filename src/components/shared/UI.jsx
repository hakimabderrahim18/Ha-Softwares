import { motion } from 'framer-motion';

export function SectionTitle({ label, title, subtitle, theme, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${center ? 'text-center' : ''}`}
    >
      {label && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 ${theme.badge}`}>
          {label}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-stone-600 text-lg max-w-2xl mx-auto">{subtitle}</p>
      )}
    </motion.div>
  );
}

export function AnimatedCard({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GlassCard({ children, className = '', theme }) {
  return (
    <div
      className={`bg-white/80 backdrop-blur-md border ${theme?.cardBorder || 'border-rose-900/15'} rounded-2xl shadow-xl shadow-stone-950/5 transition-all duration-300 ${theme?.cardHover || ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function BlobBackground({ theme }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className={`absolute -top-40 -right-40 w-96 h-96 ${theme.blob1} rounded-full mix-blend-multiply filter blur-3xl animate-blob opacity-70`} />
      <div className={`absolute -bottom-40 -left-40 w-96 h-96 ${theme.blob2} rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000 opacity-70`} />
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-80 h-80 ${theme.blob3} rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000 opacity-50`} />
    </div>
  );
}

export function StarsRating({ rating }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: rating }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

export function CTAButton({ children, primary, theme, onClick, className = '' }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
        primary
          ? `${theme.btnPrimary} hover:shadow-lg`
          : `${theme.btnOutline}`
      } ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function StatCard({ value, label, delay = 0, theme }) {
  return (
    <AnimatedCard delay={delay}>
      <div className="text-center p-6">
        <div className={`text-4xl font-bold mb-1 ${theme.gradientText}`}>{value}</div>
        <div className="text-slate-400 text-sm">{label}</div>
      </div>
    </AnimatedCard>
  );
}
