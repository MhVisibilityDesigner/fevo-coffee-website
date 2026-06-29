import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Quote, PenTool, CheckCircle } from 'lucide-react';
import { ReviewItem } from '../types';

interface ReviewsProps {
  reviews: ReviewItem[];
  onAddReview: (review: Omit<ReviewItem, 'id' | 'date'>) => void;
}

export default function Reviews({ reviews, onAddReview }: ReviewsProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    onAddReview({
      name,
      rating,
      comment,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?auto=format&fit=crop&w=150&q=80`
    });

    setIsSuccess(true);
    setName('');
    setComment('');
    setRating(5);

    setTimeout(() => {
      setIsSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-24 bg-cream-light dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Metrics Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-4 text-center lg:text-left">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-coffee-brown dark:text-latte bg-coffee-brown/10 dark:bg-latte/10 px-4 py-1.5 rounded-full">
              ULASAN PELANGGAN
            </span>
            <h2 className="serif font-black italic text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
              Apa Kata <br />
              <span className="text-coffee-brown dark:text-latte">Keluarga Fevo?</span>
            </h2>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-6">
              Kepercayaan Anda adalah prioritas utama kami. Berikut adalah ulasan jujur dari para pecinta kopi sejati yang telah berkunjung ke kedai kami.
            </p>
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center space-x-2 bg-coffee-brown hover:bg-coffee-dark text-cream font-medium px-5 py-3 rounded-full transition-all shadow-md cursor-pointer text-sm"
            >
              <PenTool className="w-4 h-4" />
              <span>Tulis Ulasan Baru</span>
            </button>
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-neutral-900 rounded-2xl p-6 sm:p-8 border border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-around gap-8">
            <div className="text-center">
              <p className="font-display font-extrabold text-6xl text-coffee-brown dark:text-latte">4.4</p>
              <p className="text-sm font-semibold text-neutral-500 mt-1">Skala 5.0</p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
                <Star className="w-5 h-5 text-amber-400 fill-amber-400 opacity-40" />
              </div>
              <p className="text-xs text-neutral-400 mt-1.5">Berdasarkan 132 ulasan</p>
            </div>

            <div className="flex-1 w-full space-y-3">
              {[
                { stars: 5, pct: '85%' },
                { stars: 4, pct: '10%' },
                { stars: 3, pct: '3%' },
                { stars: 2, pct: '2%' },
                { stars: 1, pct: '0%' }
              ].map((row) => (
                <div key={row.stars} className="flex items-center text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                  <span className="w-3 text-right">{row.stars}</span>
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 mx-1.5" />
                  <div className="flex-1 h-2.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-coffee-brown dark:bg-latte rounded-full" style={{ width: row.pct }} />
                  </div>
                  <span className="w-8 text-right ml-2">{row.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Form Overlay/Toggle */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800/80 rounded-2xl p-6 sm:p-8 mb-12 shadow-lg"
            >
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-500 animate-bounce mb-4" />
                  <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">Ulasan Berhasil Dikirim!</h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">Terima kasih atas masukan berharga Anda untuk Fevo Coffee.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white flex items-center space-x-2">
                    <PenTool className="w-5 h-5 text-coffee-brown dark:text-latte" />
                    <span>Bagikan Pengalaman Anda</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Nama Anda</label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Andi Wijaya"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Berikan Rating</label>
                      <div className="flex items-center space-x-2 py-1">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            type="button"
                            key={num}
                            onClick={() => setRating(num)}
                            className="p-1 focus:outline-none transition-transform active:scale-95"
                          >
                            <Star
                              className={`w-6 h-6 ${
                                num <= rating
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-neutral-300 dark:text-neutral-700'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Tulis Ulasan</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Bagikan rasa kopi, pelayanan, atau kenyamanan tempat Fevo Coffee..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
                    />
                  </div>

                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-5 py-2 rounded-xl text-sm font-semibold border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="bg-coffee-brown hover:bg-coffee-dark text-cream px-6 py-2 rounded-xl text-sm font-semibold transition-all shadow-md"
                    >
                      Kirim Ulasan
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Cards List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <motion.div
              key={rev.id}
              whileHover={{ y: -6 }}
              className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800/70 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="absolute right-6 top-6 w-10 h-10 text-neutral-100 dark:text-neutral-800/30 -z-0" />
              
              <div className="relative z-10">
                <div className="flex items-center space-x-1.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-200 dark:text-neutral-800'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed mb-6 font-light italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-3 mt-4 relative z-10">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 rounded-full object-cover shadow border border-neutral-100"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-display font-bold text-neutral-900 dark:text-white text-sm">
                    {rev.name}
                  </h4>
                  <p className="text-neutral-400 text-xs">{rev.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
