import { motion } from 'motion/react';
import { Target, Eye, Leaf, ShieldCheck, Heart } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-cream-light dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Images Layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-neutral-900">
              <img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80"
                alt="Suasana Fevo Coffee"
                className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Decors */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-latte/20 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-coffee-brown/10 rounded-full blur-3xl z-0" />
            
            {/* Floating badge */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute bottom-6 -right-4 z-20 bg-coffee-brown text-cream p-4 rounded-xl shadow-xl max-w-[200px]"
            >
              <p className="font-display font-extrabold text-3xl text-latte">100%</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-300">Biji Kopi Arabika & Robusta Pilihan</p>
            </motion.div>
          </div>

          {/* Right: Content Layout */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-coffee-brown dark:text-latte">
              TENTANG KAMI
            </span>
            <h2 className="serif font-black italic text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 mb-6 leading-tight">
              Lebih Dari Sekadar Secangkir Kopi, <br />
              <span className="text-coffee-brown dark:text-latte">Ini Adalah Ruang Cerita Anda</span>
            </h2>
            
            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              Berawal dari hasrat sederhana untuk menyajikan cita rasa kopi Nusantara yang otentik di sudut Tanjung Priok, Jakarta Utara, <strong className="text-coffee-brown dark:text-latte">Fevo Coffee</strong> hadir sebagai oasis kenyamanan di tengah hiruk-pikuk perkotaan. 
            </p>
            
            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
              Kami percaya bahwa kopi berkualitas tinggi mampu menghubungkan orang-orang. Oleh karena itu, setiap biji kopi kami dipilih langsung dari petani lokal di seluruh Indonesia, diproses dengan standar ketat, dan disajikan di ruang yang hangat, estetik, serta ramah untuk bernaung, bekerja (WFH), ataupun bercengkerama.
            </p>

            {/* Vision & Mission Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="p-5 bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center space-x-3 mb-3 text-coffee-brown dark:text-latte">
                  <Eye className="w-5 h-5" />
                  <h3 className="font-display font-bold text-neutral-950 dark:text-white">Visi Kami</h3>
                </div>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
                  Menjadi jaringan kedai kopi premium terkemuka yang menyajikan kopi Nusantara berkualitas tinggi dengan atmosfer yang ramah bagi setiap komunitas.
                </p>
              </div>

              <div className="p-5 bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center space-x-3 mb-3 text-coffee-brown dark:text-latte">
                  <Target className="w-5 h-5" />
                  <h3 className="font-display font-bold text-neutral-950 dark:text-white">Misi Kami</h3>
                </div>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
                  Menyediakan kualitas kopi terbaik dari hulu ke hilir, memberdayakan petani kopi lokal, dan menghadirkan pelayanan tulus demi kebahagiaan pelanggan.
                </p>
              </div>
            </div>

            {/* Highlights Bar */}
            <div className="border-t border-neutral-200 dark:border-neutral-800 pt-6 flex flex-wrap gap-6 text-neutral-700 dark:text-neutral-300">
              <div className="flex items-center space-x-2 text-sm font-medium">
                <Leaf className="w-5 h-5 text-emerald-600" />
                <span>Bahan Organik Alami</span>
              </div>
              <div className="flex items-center space-x-2 text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-coffee-brown dark:text-latte" />
                <span>Higienis & Tersertifikasi</span>
              </div>
              <div className="flex items-center space-x-2 text-sm font-medium">
                <Heart className="w-5 h-5 text-red-500" />
                <span>Dibuat dengan Sepenuh Hati</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
