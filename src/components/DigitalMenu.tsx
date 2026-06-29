import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Coffee, Apple, Sparkles, Check, MessageSquare, Utensils, Send, X, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../types';
import { formatIDR } from '../utils';

interface DigitalMenuProps {
  menuItems: MenuItem[];
}

type CategoryType = 'all' | 'coffee' | 'non-coffee' | 'signature' | 'food' | 'dessert';

export default function DigitalMenu({ menuItems }: DigitalMenuProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  
  // Checkout/Ordering fields
  const [orderType, setOrderType] = useState<'dine-in' | 'take-away' | 'delivery'>('dine-in');
  const [custName, setCustName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  // Handle category change with a small skeleton loader simulation
  const handleCategoryChange = (category: CategoryType) => {
    setIsLoading(true);
    setActiveCategory(category);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: { key: CategoryType; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'coffee', label: 'Coffee' },
    { key: 'non-coffee', label: 'Non-Coffee' },
    { key: 'signature', label: 'Signature Drink' },
    { key: 'food', label: 'Food' },
    { key: 'dessert', label: 'Dessert' }
  ];

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    const finalPrice = selectedItem.isPromo && selectedItem.promoPrice ? selectedItem.promoPrice : selectedItem.price;
    const totalPrice = finalPrice * quantity;
    
    // Compile WhatsApp text
    const text = `Halo Fevo Coffee! ☕✨
Saya ingin melakukan pemesanan digital dari website:

*Nama Pelanggan:* ${custName || 'Pelanggan'}
*Pesanan:* ${selectedItem.name} (${quantity}x)
*Harga:* ${formatIDR(finalPrice)}/item
*Total Pembayaran:* ${formatIDR(totalPrice)}
*Metode Layanan:* ${orderType.toUpperCase()}
${notes ? `*Catatan Tambahan:* ${notes}` : ''}

Mohon diproses ya, terima kasih! 🙏`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=6283169645159&text=${encodedText}`;
    
    // Open in new window
    window.open(whatsappUrl, '_blank');
    setSelectedItem(null); // Reset
  };

  return (
    <section id="menu" className="py-24 bg-white dark:bg-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-coffee-brown dark:text-latte bg-coffee-brown/10 dark:bg-latte/10 px-4 py-1.5 rounded-full">
            MENU DIGITAL KAMI
          </span>
          <h2 className="serif font-black italic text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
            Eksplorasi Rasa Terbaik dari <span className="text-coffee-brown dark:text-latte">Cangkir Fevo</span>
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400">
            Pilihlah hidangan peneman obrolan santaimu. Klik menu untuk melakukan pemesanan instan langsung terintegrasi dengan WhatsApp kami.
          </p>
        </div>

        {/* Search and Categories Bar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12">
          
          {/* Categories Tab list */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => handleCategoryChange(cat.key)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.key
                    ? 'bg-coffee-brown text-cream shadow-md shadow-coffee-brown/20 scale-105'
                    : 'bg-cream-light hover:bg-cream text-neutral-800 dark:bg-neutral-850 dark:hover:bg-neutral-800 dark:text-neutral-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Cari kopi, pastry, makanan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-cream-light dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-full py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
            />
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-neutral-400" />
          </div>

        </div>

        {/* Menu Grid */}
        {isLoading ? (
          /* Skeleton Loader */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="bg-cream-light dark:bg-neutral-850 rounded-2xl p-4 animate-pulse">
                <div className="w-full h-48 bg-neutral-200 dark:bg-neutral-800 rounded-xl mb-4" />
                <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded-md w-3/4 mb-2" />
                <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded-md w-1/2 mb-4" />
                <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded-md w-full" />
              </div>
            ))}
          </div>
        ) : (
          /* Real Data Grid */
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-16 h-16 bg-cream-light dark:bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
                  <Coffee className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Menu Tidak Ditemukan</h3>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">Coba gunakan kata kunci pencarian yang lain.</p>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {filteredItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-cream-light dark:bg-neutral-850/60 rounded-2xl overflow-hidden border border-neutral-100 dark:border-neutral-800/80 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Frame */}
                      <div className="relative overflow-hidden aspect-[4/3] bg-neutral-100 dark:bg-neutral-800">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        {/* Promo Badge */}
                        {item.isPromo && (
                          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center space-x-1 animate-bounce">
                            <Sparkles className="w-3 h-3" />
                            <span>PROMO</span>
                          </span>
                        )}
                        <span className="absolute bottom-3 right-3 bg-neutral-900/70 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-md capitalize">
                          {item.category.replace('-', ' ')}
                        </span>
                      </div>

                      {/* Info Frame */}
                      <div className="p-5">
                        <h3 className="font-display font-extrabold text-neutral-900 dark:text-white text-lg group-hover:text-coffee-brown dark:group-hover:text-latte transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-neutral-500 dark:text-neutral-400 text-xs mt-1.5 line-clamp-2 h-8 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Pricing and CTAs Frame */}
                    <div className="p-5 pt-0 border-t border-neutral-100 dark:border-neutral-800/40 mt-auto">
                      <div className="flex items-baseline justify-between mt-4 mb-4">
                        {item.isPromo && item.promoPrice ? (
                          <div className="flex flex-col">
                            <span className="text-neutral-400 line-through text-xs">
                              {formatIDR(item.price)}
                            </span>
                            <span className="text-red-600 dark:text-red-400 font-bold text-lg">
                              {formatIDR(item.promoPrice)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-coffee-brown dark:text-latte font-bold text-lg">
                            {formatIDR(item.price)}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          setCustName('');
                          setQuantity(1);
                          setNotes('');
                          setSelectedItem(item);
                        }}
                        className="w-full bg-coffee-brown hover:bg-coffee-dark text-cream font-medium py-3 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm cursor-pointer shadow-md shadow-coffee-brown/10 group-hover:shadow-coffee-brown/20"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Pesan Menu</span>
                      </button>
                    </div>

                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}

      </div>

      {/* WhatsApp Checkout Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl max-w-md w-full border border-neutral-100 dark:border-neutral-850"
            >
              {/* Header */}
              <div className="relative h-44 bg-neutral-100 dark:bg-neutral-800">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/80 p-2 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="bg-coffee-brown text-cream text-xs px-2.5 py-1 rounded-md font-semibold uppercase tracking-wider mb-1.5 inline-block">
                    {selectedItem.category}
                  </span>
                  <h3 className="font-display font-bold text-xl">{selectedItem.name}</h3>
                </div>
              </div>

              {/* Form Body */}
              <form onSubmit={handleOrderSubmit} className="p-6 space-y-4">
                
                {/* Order Type Selector */}
                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Metode Layanan</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: 'dine-in', label: 'Dine In' },
                      { key: 'take-away', label: 'Take Away' },
                      { key: 'delivery', label: 'Delivery' }
                    ].map((type) => (
                      <button
                        type="button"
                        key={type.key}
                        onClick={() => setOrderType(type.key as any)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold text-center transition-all ${
                          orderType === type.key
                            ? 'bg-coffee-brown text-cream shadow'
                            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Nama Anda</label>
                  <input
                    type="text"
                    required
                    placeholder="Masukkan nama lengkap"
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
                  />
                </div>

                {/* Quantity */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Jumlah Pesanan</span>
                  <div className="flex items-center space-x-3 bg-neutral-100 dark:bg-neutral-800 px-3 py-1.5 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="font-bold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                    >
                      -
                    </button>
                    <span className="font-bold font-mono dark:text-white">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="font-bold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Catatan (Opsional)</label>
                  <textarea
                    placeholder="Contoh: Less sugar, extra ice, sedotan kertas..."
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesanan ke WhatsApp</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
