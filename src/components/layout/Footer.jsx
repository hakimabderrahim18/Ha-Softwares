import { motion } from 'framer-motion';
import { Code2, GraduationCap, ShoppingBag, Mail, Phone, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from '../shared/SocialIcons';

export default function Footer() {
  const { isSoftware, isStore, theme, t } = useApp();
  const f = t.footer;

  const softwareHrefs = ['#services', '#portfolio', '#about', '#contact'];
  const academyHrefs = ['#courses', '#curriculum', '#career', '#enroll'];
  const storeHrefs = ['#store-hero', '#store-products', '#store-categories', '#store-contact'];

  const linkLabels = isSoftware ? f.softwareLinks : isStore ? (f.storeLinks || f.softwareLinks) : f.academyLinks;
  const linkHrefs = isSoftware ? softwareHrefs : isStore ? storeHrefs : academyHrefs;

  const handleClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center`}>
                {isSoftware ? <Code2 size={20} className="text-white" /> : isStore ? <ShoppingBag size={20} className="text-white" /> : <GraduationCap size={20} className="text-white" />}
              </div>
              <div>
                <div className="text-white font-bold text-lg">HA Group</div>
                <div className={`text-sm font-medium ${theme.gradientText}`}>
                  {isSoftware ? t.navbar.softwares : isStore ? t.navbar.store : t.navbar.academie}
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              {isSoftware ? f.softwareDesc : isStore ? (f.storeDesc || f.softwareDesc) : f.academyDesc}
            </p>

            <div className="flex gap-3 mt-6">
              {[
                { icon: InstagramIcon, href: 'https://instagram.com', name: 'Instagram' },
                { icon: FacebookIcon, href: 'https://facebook.com', name: 'Facebook' },
                { icon: WhatsAppIcon, href: 'https://wa.me/213797060052', name: 'WhatsApp' },
              ].map(({ icon: SocialIcon, href, name }) => (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  title={name}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <SocialIcon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{f.navigation}</h4>
            <ul className="space-y-2">
              {linkLabels.map((label, i) => (
                <li key={label}>
                  <button
                    onClick={() => handleClick(linkHrefs[i])}
                    className="text-slate-400 hover:text-white text-sm transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">{f.contact}</h4>
            <ul className="space-y-3">
              {[
                { Icon: Mail, text: 'hakimaitabderrahim18@gmail.com', href: 'mailto:hakimaitabderrahim18@gmail.com' },
                { Icon: Phone, text: '0797060052', href: 'tel:0797060052' },
                { Icon: MapPin, text: f.location, href: '#' },
              ].map(({ Icon, text, href }) => (
                <li key={text}>
                  <a href={href} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors">
                    <Icon size={14} className={theme.gradientText.includes('sky') ? 'text-sky-400' : 'text-violet-400'} />
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">{f.copyright}</p>
          <p className="text-slate-500 text-sm">
            {f.builtBy}{' '}
            <span className={theme.gradientText}>HA Softwares</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
