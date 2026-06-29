import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Coffee, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  isAdminMode: boolean;
  setIsAdminMode: (val: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode, isAdminMode, setIsAdminMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Ulasan', href: '#reviews' },
    { name: 'Galeri', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Lokasi', href: '#location' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/70 dark:bg-neutral-950/70 shadow-md backdrop-blur-md py-2.5 glass'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 15 }}
              className="w-10 h-10 rounded-full bg-coffee-brown flex items-center justify-center shadow-md shadow-coffee-brown/20"
            >
              <Coffee className="w-5 h-5 text-cream" />
            </motion.div>
            <span className="serif font-black italic text-xl sm:text-2xl tracking-tight text-coffee-brown dark:text-cream">
              FEVO<span className="text-latte">COFFEE</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-3 py-2 text-sm font-medium rounded-lg text-neutral-700 dark:text-neutral-300 hover:text-coffee-brown dark:hover:text-cream transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Admin Toggle Button */}
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-300 ${
                isAdminMode
                  ? 'bg-coffee-brown border-coffee-brown text-cream hover:bg-coffee-dark'
                  : 'border-coffee-brown text-coffee-brown hover:bg-coffee-brown hover:text-cream dark:border-latte dark:text-latte dark:hover:bg-latte dark:hover:text-neutral-900'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{isAdminMode ? 'Dashboard Pelanggan' : 'Admin Panel'}</span>
            </button>

            <a
              href="#menu"
              className="bg-coffee-brown hover:bg-coffee-dark text-cream font-display font-medium text-sm px-5 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-coffee-brown/20"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Admin toggle */}
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`p-2 rounded-full border transition-colors ${
                isAdminMode
                  ? 'bg-coffee-brown border-coffee-brown text-cream'
                  : 'border-coffee-brown text-coffee-brown dark:border-latte dark:text-latte'
              }`}
              title="Admin Panel"
            >
              <ShieldAlert className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 text-base font-medium rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-coffee-brown dark:hover:text-cream transition-all"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-3 px-3">
                <a
                  href="#menu"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center bg-coffee-brown text-cream font-display font-medium py-3 rounded-full shadow-md shadow-coffee-brown/20"
                >
                  Pesan Sekarang
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
