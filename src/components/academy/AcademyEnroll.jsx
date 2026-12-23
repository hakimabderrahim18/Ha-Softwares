import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { academyCourses } from '../../data/index';
import { SectionTitle, GlassCard, CTAButton } from '../shared/UI';
import { Send, Headphones, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '../shared/SocialIcons';

export default function AcademyEnroll() {
  const { theme, t } = useApp();
  const en = t.academy.enroll;
  const [form, setForm] = useState({ name: '', email: '', course: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitting(true);

    const apiBase = import.meta.env.VITE_API_BASE_URL || '';

    try {
      let savedToBackend = false;
      try {
        const apiRes = await fetch(`${apiBase}/api/enrollments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            course: form.course || 'Not specified',
            message: form.message || '',
          }),
        });
        savedToBackend = apiRes.ok;
      } catch {
        savedToBackend = false;
      }

      if (savedToBackend) {
        setSubmitted(true);
        setForm({ name: '', email: '', course: '', message: '' });
      } else {
        const res = await fetch('https://formsubmit.co/ajax/hakimaitabderrahim18@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Course Enrollment Request from ${form.name}`,
            Name: form.name,
            Email: form.email,
            Course: form.course || 'Not specified',
            Message: form.message || 'No additional message',
          }),
        });

        if (res.ok) {
          setSubmitted(true);
          setForm({ name: '', email: '', course: '', message: '' });
        } else {
          window.location.href = `mailto:hakimaitabderrahim18@gmail.com?subject=New Enrollment Request from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(`Course: ${form.course}\nMessage: ${form.message}`)}`;
        }
      }
    } catch {
      window.location.href = `mailto:hakimaitabderrahim18@gmail.com?subject=New Enrollment Request from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(`Course: ${form.course}\nMessage: ${form.message}`)}`;
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    { name: 'WhatsApp', icon: WhatsAppIcon, href: 'https://wa.me/213797060052', color: 'hover:bg-green-500/20 hover:border-green-500/40 text-green-400' },
    { name: 'Instagram', icon: InstagramIcon, href: 'https://instagram.com', color: 'hover:bg-pink-500/20 hover:border-pink-500/40 text-pink-400' },
    { name: 'Facebook', icon: FacebookIcon, href: 'https://facebook.com', color: 'hover:bg-blue-500/20 hover:border-blue-500/40 text-blue-400' },
  ];

  return (
    <section id="enroll" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={en.label}
          title={en.title}
          subtitle={en.subtitle}
          theme={theme}
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Enrollment Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard theme={theme} className="p-8">
              <h3 className="text-stone-900 font-extrabold text-xl mb-6">{en.formTitle}</h3>
              {submitted ? (
                <div className="p-6 bg-rose-900/10 border border-rose-900/30 rounded-2xl text-center">
                  <CheckCircle2 size={40} className="text-rose-800 mx-auto mb-3" />
                  <h4 className="text-stone-900 font-extrabold text-lg mb-1">Enrollment Submitted!</h4>
                  <p className="text-stone-700 text-sm">
                    Thank you! Your enrollment application has been forwarded to <strong>hakimaitabderrahim18@gmail.com</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-bold text-rose-800 hover:text-rose-950 underline cursor-pointer"
                  >
                    Submit another enrollment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-stone-700 font-semibold text-sm mb-1.5 block">{en.nameLabel}</label>
                    <input
                      type="text" name="name" required value={form.name} onChange={handleChange}
                      placeholder={en.namePlaceholder}
                      className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-700 focus:ring-1 focus:ring-rose-700 shadow-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-stone-700 font-semibold text-sm mb-1.5 block">{en.emailLabel}</label>
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      placeholder={en.emailPlaceholder}
                      className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-700 focus:ring-1 focus:ring-rose-700 shadow-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-stone-700 font-semibold text-sm mb-1.5 block">{en.courseLabel}</label>
                    <select
                      name="course" value={form.course} onChange={handleChange}
                      className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:border-rose-700 shadow-sm transition-all cursor-pointer"
                    >
                      <option value="">{en.courseDefault}</option>
                      {academyCourses.map((c) => (
                        <option key={c.id} value={c.title}>{c.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-stone-700 font-semibold text-sm mb-1.5 block">{en.msgLabel}</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      rows={4} placeholder={en.msgPlaceholder}
                      className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-700 focus:ring-1 focus:ring-rose-700 shadow-sm transition-all resize-none"
                    />
                  </div>
                  <CTAButton primary theme={theme} className="w-full justify-center cursor-pointer" disabled={submitting}>
                    <span className="flex items-center justify-center gap-2"><Send size={16} /> {submitting ? 'Submitting...' : en.submitBtn}</span>
                  </CTAButton>
                </form>
              )}
            </GlassCard>
          </motion.div>

          {/* Support Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {[
              { Icon: Headphones, href: '#' },
              { Icon: Mail, href: 'mailto:hakimaitabderrahim18@gmail.com' },
              { Icon: Phone, href: 'tel:0797060052' },
              { Icon: MapPin, href: '#' },
            ].map(({ Icon, href }, i) => {
              const card = en.support[i];
              return (
              <motion.a
                key={card?.title || i}
                href={href}
                whileHover={{ scale: 1.02, x: 4 }}
                className={`flex items-start gap-4 p-5 bg-white/80 border ${theme.cardBorder} rounded-2xl shadow-md shadow-stone-950/5 transition-all block`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center shrink-0 shadow-md shadow-rose-950/20`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-stone-900 font-extrabold text-sm mb-1">{card?.title}</div>
                  <div className="text-stone-600 text-sm">{card?.desc}</div>
                </div>
              </motion.a>
              );
            })}

            {/* Social Media Links for Academy */}
            <div className="pt-2">
              <div className="text-stone-600 text-xs font-bold mb-3 uppercase tracking-wider">Connect With Us</div>
              <div className="grid grid-cols-3 gap-3">
                {socialLinks.map(({ name, icon: SocialIcon, href, color }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center justify-center gap-2 p-3 bg-white border border-stone-300 rounded-xl text-stone-800 text-xs font-bold shadow-sm transition-all ${color}`}
                  >
                    <SocialIcon size={16} />
                    <span>{name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
