import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tag, Copy, Check, Calendar, Ticket } from 'lucide-react';
import { PromoItem } from '../types';

interface PromoBannerProps {
  promos: PromoItem[];
}

export default function PromoBanner({ promos }: PromoBannerProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  if (!promos || promos.length === 0) return null;

  return (
    <section className="py-12 bg-coffee-brown text-cream overflow-hidden relative">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-latte/10 rounded-full blur-2xl -translate-y-12 translate-x-12" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neutral-900/20 rounded-full blur-2xl translate-y-12 -translate-x-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Header */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-cream/10 px-3.5 py-1.5 rounded-full mb-3 border border-cream/20">
              <Ticket className="w-4 h-4 text-latte" />
              <span className="text-xs font-semibold uppercase tracking-widest text-latte">Kupon Promo Terbatas</span>
            </div>
            <h2 className="serif font-black italic text-3xl sm:text-4xl text-white">
              Hemat Lebih Banyak di <span className="text-latte">Fevo Coffee!</span>
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base mt-2 max-w-lg">
              Gunakan kode voucher eksklusif ini di kasir atau cantumkan saat pemesanan WhatsApp untuk menikmati penawaran istimewa kami.
            </p>
          </div>

          {/* Promos slider / row */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-6 justify-center">
            {promos.map((promo) => (
              <motion.div
                key={promo.id}
                whileHover={{ y: -4 }}
                className="bg-neutral-900/90 dark:bg-neutral-950/95 border border-white/10 p-6 rounded-2xl flex flex-col justify-between w-full sm:w-80 shadow-xl"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-latte text-neutral-950 text-xs font-bold px-2.5 py-1 rounded-md flex items-center space-x-1">
                      <Tag className="w-3 h-3" />
                      <span>DISKON {promo.discountPercent}%</span>
                    </span>
                    <span className="text-neutral-400 text-xs flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>s/d {promo.expiryDate}</span>
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white text-lg mb-1.5">
                    {promo.title}
                  </h3>
                  <p className="text-neutral-300 text-xs leading-relaxed mb-4">
                    {promo.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center justify-between bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-2.5 transition-all">
                    <span className="font-mono text-sm font-semibold tracking-wider text-latte select-all pl-2">
                      {promo.code}
                    </span>
                    <button
                      onClick={() => handleCopy(promo.code)}
                      className="bg-coffee-brown hover:bg-coffee-dark text-cream p-2 rounded-lg transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                      title="Salin Kode"
                    >
                      {copiedCode === promo.code ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-xs text-emerald-400 font-semibold">Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-xs font-semibold">Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
