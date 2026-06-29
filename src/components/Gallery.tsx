import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, X, ChevronLeft, ChevronRight, Eye, Focus } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryProps {
  galleryItems: GalleryItem[];
}

type FilterCategory = 'all' | 'ambiance' | 'products' | 'barista';

export default function Gallery({ galleryItems }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const filters: { key: FilterCategory; label: string }[] = [
    { key: 'all', label: 'Semua Foto' },
    { key: 'ambiance', label: 'Suasana Cafe' },
    { key: 'products', label: 'Produk Kami' },
    { key: 'barista', label: 'Barista' }
  ];

  return (
    <section id="gallery" className="py-24 bg-white dark:bg-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-coffee-brown dark:text-latte bg-coffee-brown/10 dark:bg-latte/10 px-4 py-1.5 rounded-full">
            GALERI FOTO
          </span>
          <h2 className="serif font-black italic text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
            Keindahan Sudut <span className="text-coffee-brown dark:text-latte">Fevo Coffee</span>
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400">
            Eksplorasi representasi visual kenyamanan, cita rasa hidangan, dan ketulusan proses penyeduhan yang kami tawarkan kepada Anda.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeFilter === f.key
                  ? 'bg-coffee-brown text-cream shadow-md shadow-coffee-brown/20'
                  : 'bg-cream-light hover:bg-cream text-neutral-800 dark:bg-neutral-850 dark:hover:bg-neutral-800 dark:text-neutral-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-2xl aspect-[4/3] group cursor-pointer bg-neutral-100 dark:bg-neutral-800 shadow-sm border border-neutral-100 dark:border-neutral-800"
                onClick={() => setLightboxIndex(index)}
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Card on hover */}
                <div className="absolute inset-0 bg-neutral-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <div className="bg-coffee-brown/20 backdrop-blur-sm self-start p-1.5 rounded-lg mb-2 text-latte">
                    <Focus className="w-4 h-4" />
                  </div>
                  <p className="text-white text-sm font-medium line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                  <span className="text-neutral-400 text-xs mt-1.5 uppercase font-mono font-semibold tracking-wider">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-neutral-950/95 flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-white p-2 bg-neutral-900/50 hover:bg-neutral-900 rounded-full transition-all z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 text-neutral-400 hover:text-white p-3 bg-neutral-900/50 hover:bg-neutral-900 rounded-full transition-all z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Center Frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl w-full flex flex-col items-center select-none"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredItems[lightboxIndex].url}
                alt="Enlarged gallery preview"
                className="max-h-[70vh] w-auto object-contain rounded-xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              
              <div className="w-full text-center mt-6 max-w-xl">
                <p className="text-neutral-300 text-sm leading-relaxed">
                  {filteredItems[lightboxIndex].caption}
                </p>
                <div className="flex justify-center items-center space-x-2 mt-3">
                  <span className="bg-coffee-brown text-cream text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <span className="text-xs text-neutral-500 font-mono">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 text-neutral-400 hover:text-white p-3 bg-neutral-900/50 hover:bg-neutral-900 rounded-full transition-all z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
