import { Coffee, Instagram, Facebook, Twitter, MessageSquare, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo Brand column */}
          <div className="space-y-4">
            <a href="#home" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-full bg-coffee-brown flex items-center justify-center">
                <Coffee className="w-5 h-5 text-cream" />
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">
                FEVO<span className="text-latte">COFFEE</span>
              </span>
            </a>
            <p className="text-xs leading-relaxed font-light">
              Menghadirkan kenikmatan kopi premium 100% Nusantara dengan atmosfer modern minimalis yang menyambut kehangatan perjumpaan Anda.
            </p>
            
            {/* Social channels */}
            <div className="flex space-x-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-coffee-brown text-neutral-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-coffee-brown text-neutral-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-coffee-brown text-neutral-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links column */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Tautan Cepat</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#home" className="hover:text-latte transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-latte transition-colors">Tentang Kami</a></li>
              <li><a href="#menu" className="hover:text-latte transition-colors">Menu Digital</a></li>
              <li><a href="#reviews" className="hover:text-latte transition-colors">Ulasan Pelanggan</a></li>
              <li><a href="#gallery" className="hover:text-latte transition-colors">Galeri Foto</a></li>
            </ul>
          </div>

          {/* Contact details column */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Informasi Kontak</h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-latte shrink-0 mt-0.5" />
                <span className="leading-relaxed">Jl. Mundu No.25, RT.12/RW.11, Lagoa, Kec. Tanjung Priok, Jakarta Utara, DKI Jakarta 14270</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-latte shrink-0" />
                <span>0831-6964-5159</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-latte shrink-0" />
                <span>hello@fevocoffee.com</span>
              </li>
            </ul>
          </div>

          {/* Business working hours column */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Jam Layanan</h4>
            <p className="text-xs leading-relaxed mb-3 font-light">
              Kami buka setiap hari sepanjang tahun untuk menyambut kunjungan spesial Anda.
            </p>
            <div className="bg-neutral-900/60 p-4 rounded-xl border border-neutral-800">
              <p className="text-white text-xs font-bold">Buka Setiap Hari</p>
              <p className="text-[10px] text-neutral-400 mt-1">Hingga pukul 22.00 WIB</p>
            </div>
          </div>

        </div>

        {/* Legal block */}
        <div className="border-t border-neutral-900 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
          <p>© 2026 Fevo Coffee Jakarta. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <a href="#home" className="hover:underline">Privacy Policy</a>
            <a href="#home" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
