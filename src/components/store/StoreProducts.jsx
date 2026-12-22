import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, ExternalLink, Star, Eye, X, Check, ArrowRight, Code, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SectionTitle, GlassCard, AnimatedCard, StarsRating } from '../shared/UI';
import { WhatsAppIcon } from '../shared/SocialIcons';

const COMMERCEPRO_FALLBACK_URL =
  'https://github.com/hakimabderrahim18/CommercePro/releases/download/v1.0.34/CommercePro-Setup-1.0.34.exe';

export default function StoreProducts({ products }) {
  const { theme, t } = useApp();
  const sp = t.store.products;
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [commerceProUrl, setCommerceProUrl] = useState(COMMERCEPRO_FALLBACK_URL);

  useEffect(() => {
    fetch('https://api.github.com/repos/hakimabderrahim18/CommercePro/releases/latest')
      .then((res) => res.json())
      .then((release) => {
        const exe = (release.assets || []).find((a) => a.name.endsWith('.exe'));
        if (exe && exe.browser_download_url) {
          setCommerceProUrl(exe.browser_download_url);
        }
      })
      .catch(() => {});
  }, []);

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setActiveImage(product.image);
  };

  const handleBuyClick = (product) => {
    const apiBase = import.meta.env.VITE_API_BASE_URL || '';
    fetch(`${apiBase}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: product.id,
        productTitle: product.title,
        priceDzd: product.priceDzd,
        priceUsd: product.priceUsd,
        source: 'whatsapp',
      }),
    }).catch(() => {});
    const message = `Hello HA Group! I would like to order the product: ${product.title} (${product.priceDzd} / ${product.priceUsd}). Link: ${product.url || 'N/A'}`;
    const whatsappUrl = `https://wa.me/213797060052?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="store-products" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label={sp.label}
          title={sp.title}
          subtitle={sp.subtitle}
          theme={theme}
        />

        {products.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white/5 border border-white/10 rounded-2xl max-w-xl mx-auto">
            <p className="text-slate-400 text-base">{sp.noResults}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p, i) => (
              <AnimatedCard key={p.id} delay={i * 0.08}>
                <GlassCard theme={theme} className="p-0 overflow-hidden flex flex-col h-full group">
                  {/* Image Header */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                    {/* Badge */}
                    <span className="absolute top-3 left-3 bg-emerald-500/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg backdrop-blur-md">
                      {p.badge}
                    </span>

                    {/* Price */}
                    <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-right">
                      <div className="text-white font-extrabold text-sm">{p.priceDzd}</div>
                      <div className="text-emerald-400 text-xs font-semibold">{p.priceUsd}</div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                          {p.category}
                        </span>
                        <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                          <Star size={13} className="fill-amber-400 text-amber-400" />
                          <span>{p.rating}</span>
                          <span className="text-slate-500 font-normal">({p.reviews})</span>
                        </div>
                      </div>

                      <h3 className="text-stone-900 font-extrabold text-lg mb-2 group-hover:text-rose-800 transition-colors">
                        {p.title}
                      </h3>

                      <p className="text-stone-600 text-sm leading-relaxed mb-4 line-clamp-2">
                        {p.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-rose-900/10 border border-rose-900/20 text-stone-700 font-medium text-xs px-2.5 py-1 rounded-lg"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-4 border-t border-stone-200">
                      <button
                        onClick={() => openProductModal(p)}
                        className="p-2.5 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-xl text-stone-700 hover:text-stone-950 transition-all cursor-pointer"
                        title={sp.viewDetails}
                      >
                        <Eye size={16} />
                      </button>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-xl text-stone-700 hover:text-stone-950 text-xs font-semibold transition-all"
                        >
                          <ExternalLink size={14} />
                          <span>{sp.liveDemo}</span>
                        </a>
                      )}
                      {p.downloadUrl ? (
                        <a
                          id={p.id === 9 ? 'commercepro-download-btn' : undefined}
                          href={p.id === 9 ? commerceProUrl : p.downloadUrl}
                          download
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 ${theme.btnPrimary} text-white rounded-xl text-xs font-bold transition-all cursor-pointer text-center`}
                        >
                          <Download size={14} className="shrink-0" />
                          <span className="truncate">{p.downloadLabel || 'Télécharger'}</span>
                        </a>
                      ) : (
                        <button
                          onClick={() => handleBuyClick(p)}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 ${theme.btnPrimary} text-white rounded-xl text-xs font-bold transition-all cursor-pointer`}
                        >
                          <ShoppingCart size={14} />
                          <span>{sp.buyNow}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </AnimatedCard>
            ))}
          </div>
        )}

        {/* Product Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-slate-900 border border-rose-600/30 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
                >
                  <X size={18} />
                </button>

                <div className="aspect-video rounded-2xl overflow-hidden mb-3 border border-white/10">
                  <img
                    src={activeImage || selectedProduct.image}
                    alt={selectedProduct.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Thumbnails Gallery */}
                {selectedProduct.images && selectedProduct.images.length > 1 && (
                  <div className="flex gap-2.5 mb-6 overflow-x-auto pb-1">
                    {selectedProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(img)}
                        className={`w-24 aspect-video rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          (activeImage || selectedProduct.image) === img
                            ? 'border-rose-500 scale-105 shadow-md shadow-rose-900/30'
                            : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${theme.badge}`}>
                    {selectedProduct.category}
                  </span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-white">{selectedProduct.priceDzd}</span>
                    <span className="text-amber-400 text-sm font-bold ml-2">({selectedProduct.priceUsd})</span>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white mb-3">{selectedProduct.title}</h2>
                <div className="text-slate-300 text-sm leading-relaxed mb-6 whitespace-pre-line bg-white/5 border border-white/10 p-4 rounded-2xl">
                  {selectedProduct.fullDescription || selectedProduct.description}
                </div>

                <div className="mb-6">
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">Included Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.tags.map((tag) => (
                      <span key={tag} className="bg-rose-950/60 border border-rose-600/30 text-rose-300 text-xs px-3 py-1 rounded-xl font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  {selectedProduct.url && (
                    <a
                      href={selectedProduct.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-white text-sm font-semibold transition-all"
                    >
                      <ExternalLink size={16} />
                      <span>{sp.liveDemo}</span>
                    </a>
                  )}
                  {selectedProduct.downloadUrl && (
                    <a
                      id={selectedProduct.id === 9 ? 'commercepro-download-btn-modal' : undefined}
                      href={selectedProduct.id === 9 ? commerceProUrl : selectedProduct.downloadUrl}
                      download
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-rose-700 to-amber-600 hover:shadow-lg hover:shadow-rose-500/25 text-white rounded-xl text-sm font-bold transition-all cursor-pointer text-center"
                    >
                      <Download size={16} className="shrink-0" />
                      <span>{selectedProduct.downloadLabel || 'Télécharger'}</span>
                    </a>
                  )}
                  <button
                    onClick={() => {
                      handleBuyClick(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:shadow-lg hover:shadow-emerald-500/25 text-white rounded-xl text-sm font-bold transition-all cursor-pointer"
                  >
                    <WhatsAppIcon size={18} />
                    <span>{sp.contactToBuy}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
