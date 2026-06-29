import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle, Navigation, ExternalLink } from 'lucide-react';

export default function ContactAndMap() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Simulate sending message
    setIsSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => {
      setIsSent(false);
    }, 4000);
  };

  const address = 'Jl. Mundu No.25, RT.12/RW.11, Lagoa, Kec. Tanjung Priok, Jakarta Utara, DKI Jakarta 14270';
  const phone = '0831-6964-5159';

  return (
    <section id="location" className="py-24 bg-white dark:bg-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-coffee-brown dark:text-latte bg-coffee-brown/10 dark:bg-latte/10 px-4 py-1.5 rounded-full">
            KONTAK & LOKASI
          </span>
          <h2 className="serif font-black italic text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
            Kunjungi Kami di <span className="text-coffee-brown dark:text-latte">Tanjung Priok</span>
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400">
            Temukan kenyamanan kopi murni premium di ruang fisik kami, atau hubungi kami untuk kerja sama katering dan acara khusus.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Coordinates & Hours & Form */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Cards info */}
            <div className="bg-cream-light dark:bg-neutral-850 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-6">
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-coffee-brown text-cream flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-neutral-900 dark:text-white text-sm">Alamat Lengkap</h4>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs mt-1 leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-coffee-brown text-cream flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-neutral-900 dark:text-white text-sm">Hubungi Kami</h4>
                  <a href={`tel:${phone}`} className="text-coffee-brown dark:text-latte text-xs font-semibold hover:underline mt-1 block">
                    {phone}
                  </a>
                  <p className="text-neutral-400 text-[10px] mt-0.5">Tersedia panggilan suara & chat WhatsApp</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-coffee-brown text-cream flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-neutral-900 dark:text-white text-sm">Jam Operasional</h4>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs mt-1 leading-relaxed">
                    Buka setiap hari: 08.00 - 22.00 WIB
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Email Form */}
            <div className="bg-cream-light dark:bg-neutral-850 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800">
              <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white mb-4 flex items-center space-x-2">
                <Mail className="w-5 h-5 text-coffee-brown dark:text-latte" />
                <span>Kirim Pesan Langsung</span>
              </h3>

              <AnimatePresence mode="wait">
                {isSent ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="flex flex-col items-center justify-center py-8 text-center"
                  >
                    <CheckCircle className="w-12 h-12 text-emerald-500 mb-3 animate-bounce" />
                    <p className="font-display font-bold text-neutral-900 dark:text-white">Pesan Terkirim!</p>
                    <p className="text-neutral-500 dark:text-neutral-400 text-xs mt-1">Kami akan merespon email Anda sesegera mungkin.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Nama Lengkap"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Alamat Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
                      />
                    </div>
                    <div>
                      <textarea
                        required
                        rows={3}
                        placeholder="Tulis pesan atau pertanyaan Anda di sini..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-coffee-brown hover:bg-coffee-dark text-cream font-semibold py-2.5 rounded-xl text-xs transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Kirim Sekarang</span>
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Right Column: Google Maps Integrations */}
          <div className="lg:col-span-7 flex flex-col h-full justify-between">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 h-[380px] sm:h-[420px] shadow-sm bg-neutral-100">
              <iframe
                title="Google Maps Location"
                src="https://maps.google.com/maps?q=Jl.%20Mundu%20No.25,%20Lagoa,%20Tanjung%20Priok,%20Jakarta%20Utara&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Quick Action Buttons for location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <a
                href="https://maps.google.com/?q=Jl.+Mundu+No.25,+Lagoa,+Tanjung+Priok,+Jakarta+Utara"
                target="_blank"
                rel="noreferrer"
                className="bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-4 rounded-xl text-xs transition-all text-center flex items-center justify-center space-x-2 shadow-md cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-latte" />
                <span>Navigasi Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-55" />
              </a>

              <a
                href={`tel:${phone}`}
                className="bg-coffee-brown hover:bg-coffee-dark text-cream font-semibold py-4 rounded-xl text-xs transition-all text-center flex items-center justify-center space-x-2 shadow-md cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Hubungi via Telepon Langsung</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
