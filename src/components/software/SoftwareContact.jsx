import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { SectionTitle, GlassCard, CTAButton } from '../shared/UI';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '../shared/SocialIcons';

export default function SoftwareContact() {
  const { theme, t } = useApp();
  const c = t.software.contact;
  const [form, setForm] = useState({ name: '', email: '', description: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.description) return;
    setSubmitting(true);

    const apiBase = import.meta.env.VITE_API_BASE_URL || '';

    try {
      let savedToBackend = false;
      try {
        const apiRes = await fetch(`${apiBase}/api/contacts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            description: form.description,
          }),
        });
        savedToBackend = apiRes.ok;
      } catch {
        savedToBackend = false;
      }

      if (savedToBackend) {
        setSubmitted(true);
        setForm({ name: '', email: '', description: '' });
      } else {
        const res = await fetch('https://formsubmit.co/ajax/hakimaitabderrahim18@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Software Project Request from ${form.name}`,
            Name: form.name,
            Email: form.email,
            Description: form.description,
          }),
        });

        if (res.ok) {
          setSubmitted(true);
          setForm({ name: '', email: '', description: '' });
        } else {
          window.location.href = `mailto:hakimaitabderrahim18@gmail.com?subject=New Project Request from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.description)}`;
        }
      }
    } catch {
      window.location.href = `mailto:hakimaitabderrahim18@gmail.com?subject=New Project Request from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.description)}`;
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
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={c.label}
          title={c.title}
          subtitle={c.subtitle}
          theme={theme}
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard theme={theme} className="p-8">
              <h3 className="text-stone-900 font-extrabold text-xl mb-6">{c.formTitle}</h3>
              {submitted ? (
                <div className="p-6 bg-rose-900/10 border border-rose-900/30 rounded-2xl text-center">
                  <CheckCircle2 size={40} className="text-rose-800 mx-auto mb-3" />
                  <h4 className="text-stone-900 font-extrabold text-lg mb-1">Message Sent Successfully!</h4>
                  <p className="text-stone-700 text-sm">
                    Thank you for reaching out. Your inquiry has been forwarded directly to <strong>hakimaitabderrahim18@gmail.com</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-bold text-rose-800 hover:text-rose-950 underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-stone-700 font-semibold text-sm mb-1.5 block">{c.nameLabel}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder={c.namePlaceholder}
                      className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-700 focus:ring-1 focus:ring-rose-700 shadow-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-stone-700 font-semibold text-sm mb-1.5 block">{c.emailLabel}</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder={c.emailPlaceholder}
                      className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-700 focus:ring-1 focus:ring-rose-700 shadow-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-stone-700 font-semibold text-sm mb-1.5 block">{c.descLabel}</label>
                    <textarea
                      name="description"
                      required
                      value={form.description}
                      onChange={handleChange}
                      rows={5}
                      placeholder={c.descPlaceholder}
                      className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-700 focus:ring-1 focus:ring-rose-700 shadow-sm transition-all resize-none"
                    />
                  </div>
                  <CTAButton
                    primary
                    theme={theme}
                    className="w-full justify-center cursor-pointer"
                    disabled={submitting}
                  >
                    <span className="flex items-center gap-2 justify-center">
                      <Send size={16} /> {submitting ? 'Sending...' : c.sendBtn}
                    </span>
                  </CTAButton>
                </form>
              )}
            </GlassCard>
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {[
              { Icon: Mail, href: 'mailto:hakimaitabderrahim18@gmail.com' },
              { Icon: Phone, href: 'tel:0797060052' },
              { Icon: MapPin, href: '#' },
              { Icon: MessageSquare, href: '#' },
            ].map(({ Icon, href }, i) => {
              const info = c.contactItems[i];
              return (
                <motion.a
                  key={info.label}
                  href={href}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className={`flex items-center gap-4 p-5 bg-white/80 border ${theme.cardBorder} rounded-2xl shadow-md shadow-stone-950/5 transition-all block`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center shrink-0 shadow-md shadow-rose-950/20`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-stone-500 text-xs mb-0.5">{info.label}</div>
                    <div className="text-stone-900 font-extrabold">{info.value}</div>
                    <div className="text-stone-600 text-xs">{info.sub}</div>
                  </div>
                </motion.a>
              );
            })}

            {/* Social Media Buttons */}
            <div className="pt-2">
              <div className="text-stone-600 text-xs font-bold mb-3 uppercase tracking-wider">Connect on Social Media</div>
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

            {/* Location Badge */}
            <div className={`h-36 bg-white/80 border ${theme.cardBorder} rounded-2xl flex items-center justify-center mt-4 relative overflow-hidden shadow-md shadow-stone-950/5`}>
              <div className="absolute inset-0 bg-gradient-to-br from-rose-900/5 to-amber-700/5" />
              <div className="text-center relative z-10">
                <MapPin size={32} className="text-rose-800 mx-auto mb-2 animate-bounce" />
                <span className="text-stone-900 font-extrabold text-base block">{c.contactItems[2].value}</span>
                <span className="text-stone-600 text-xs font-medium">{c.contactItems[2].sub}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
