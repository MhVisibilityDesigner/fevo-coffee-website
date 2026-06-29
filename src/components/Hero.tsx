import { motion } from 'motion/react';
import { ArrowRight, Coffee, Award, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-neutral-900 overflow-hidden"
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1920&q=80"
          alt="Premium Barista Brewing"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-900/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-neutral-950 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-32 text-left">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-latte/20 border border-latte/40 px-4 py-1.5 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-latte" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-latte">
              #1 Premium Coffee Shop di Jakarta Utara
            </span>
          </motion.div>

          {/* Main Headings */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="serif font-black italic text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-none mb-6"
          >
            Menyeduh Kehangatan, <br />
            <span className="text-latte">Menghidupkan Cerita.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-neutral-300 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl font-light italic"
          >
            Selamat datang di <strong className="text-white font-medium">Fevo Coffee</strong>. Cita rasa kopi autentik dari biji pilihan nusantara, diseduh dengan hati untuk menemani setiap cerita Anda.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12"
          >
            <a
              href="#menu"
              className="group bg-coffee-brown hover:bg-coffee-dark text-cream font-display font-medium text-center px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-coffee-brown/30 flex items-center justify-center space-x-2"
            >
              <span>Pesan Sekarang</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>

            <a
              href="#menu"
              className="border border-white/30 hover:border-white text-white hover:bg-white/10 font-display font-medium text-center px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Coffee className="w-4 h-4" />
              <span>Lihat Menu Kami</span>
            </a>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-latte/15 flex items-center justify-center text-latte">
                <span className="font-bold text-sm">4.4</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm">Rating 4.4 / 5</p>
                <p className="text-neutral-400 text-xs">132 Ulasan Pelanggan</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-latte/15 flex items-center justify-center text-latte">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Biji Kopi Pilihan</p>
                <p className="text-neutral-400 text-xs">100% Single Origin</p>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-latte/15 flex items-center justify-center text-latte">
                <span className="font-bold text-xs uppercase">Open</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm">Buka Setiap Hari</p>
                <p className="text-neutral-400 text-xs">Hingga 22:00 WIB</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
