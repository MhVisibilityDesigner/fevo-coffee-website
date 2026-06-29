import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_DATA } from '../data';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-cream-light dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-coffee-brown dark:text-latte bg-coffee-brown/10 dark:bg-latte/10 px-4 py-1.5 rounded-full">
            TANYA JAWAB (FAQ)
          </span>
          <h2 className="serif font-black italic text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
            Pertanyaan yang <span className="text-coffee-brown dark:text-latte">Sering Diajukan</span>
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm">
            Temukan jawaban cepat seputar pemesanan, produk kopi, layanan katering, maupun fasilitas operasional kami.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className="w-5 h-5 text-coffee-brown dark:text-latte shrink-0" />
                    <span className="font-display font-semibold text-neutral-900 dark:text-white text-base">
                      {faq.question}
                    </span>
                  </div>
                  <div className="p-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 transition-transform">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-neutral-500 dark:text-neutral-400 border-t border-neutral-50 dark:border-neutral-800 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
