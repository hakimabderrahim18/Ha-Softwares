import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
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
    <footer className="bg-[#F2ECE4] border-t border-rose-950/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center shadow-md shadow-rose-950/20`}>
                {isSoftware ? <Code2 size={20} className="text-white" /> : isStore ? <ShoppingBag size={20} className="text-white" /> : <GraduationCap size={20} className="text-white" />}
              </div>
              <div>
                <div className="text-stone-900 font-extrabold text-lg tracking-tight">HA Group</div>
                <div className={`text-sm font-bold ${theme.gradientText}`}>
                  {isSoftware ? t.navbar.softwares : isStore ? t.navbar.store : t.navbar.academie}
                </div>
              </div>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed max-w-xs">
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
                  className="w-9 h-9 rounded-xl bg-white border border-stone-300 flex items-center justify-center text-stone-700 hover:text-rose-900 hover:bg-stone-100 shadow-sm transition-all"
                >
                  <SocialIcon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-stone-900 font-extrabold mb-4">{f.navigation}</h4>
            <ul className="space-y-2">
              {linkLabels.map((label, i) => (
                <li key={label}>
                  <button
                    onClick={() => handleClick(linkHrefs[i])}
                    className="text-stone-600 hover:text-rose-900 font-medium text-sm transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-stone-900 font-extrabold mb-4">{f.contact}</h4>
            <ul className="space-y-3">
              {[
                { Icon: Mail, text: 'hakimaitabderrahim18@gmail.com', href: 'mailto:hakimaitabderrahim18@gmail.com' },
                { Icon: Phone, text: '0797060052', href: 'tel:0797060052' },
                { Icon: MapPin, text: f.location, href: '#' },
              ].map(({ Icon, text, href }) => (
                <li key={text}>
                  <a href={href} className="flex items-center gap-2 text-stone-600 hover:text-rose-900 font-medium text-sm transition-colors">
                    <Icon size={14} className="text-rose-800 shrink-0" />
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-rose-950/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm">{f.copyright}</p>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="text-stone-400 hover:text-rose-800 text-xs font-semibold transition-colors">
              Admin
            </Link>
            <p className="text-stone-500 text-sm font-medium">
              {f.builtBy}{' '}
              <span className={theme.gradientText}>HA Softwares</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
