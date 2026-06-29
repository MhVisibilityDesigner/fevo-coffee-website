import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ArrowUp } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import PromoBanner from './components/PromoBanner';
import DigitalMenu from './components/DigitalMenu';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import FAQSection from './components/FAQSection';
import ContactAndMap from './components/ContactAndMap';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';

// Types and Utils
import { MenuItem, GalleryItem, PromoItem, ReviewItem } from './types';
import { 
  getPersistedMenu, savePersistedMenu,
  getPersistedReviews, savePersistedReviews,
  getPersistedGallery, savePersistedGallery,
  getPersistedPromos, savePersistedPromos 
} from './utils';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('fevo_theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Admin Dashboard Active Toggle State
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Core Persistent States
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [promos, setPromos] = useState<PromoItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);

  // Scroll visibility states
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Load state on mount
  useEffect(() => {
    setMenuItems(getPersistedMenu());
    setReviews(getPersistedReviews());
    setGalleryItems(getPersistedGallery());
    setPromos(getPersistedPromos());

    // Scroll listener for back to top
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync state modifications to localStorage
  useEffect(() => {
    if (menuItems.length > 0) savePersistedMenu(menuItems);
  }, [menuItems]);

  useEffect(() => {
    if (reviews.length > 0) savePersistedReviews(reviews);
  }, [reviews]);

  useEffect(() => {
    if (galleryItems.length > 0) savePersistedGallery(galleryItems);
  }, [galleryItems]);

  useEffect(() => {
    if (promos.length > 0) savePersistedPromos(promos);
  }, [promos]);

  // Apply dark class to body document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('fevo_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('fevo_theme', 'light');
    }
  }, [darkMode]);

  const handleAddReview = (newReview: Omit<ReviewItem, 'id' | 'date'>) => {
    const fullReview: ReviewItem = {
      id: 'rev_' + Date.now(),
      date: 'Baru saja',
      ...newReview
    };
    setReviews([fullReview, ...reviews]);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const phoneWhatsApp = '6283169645159';
  const waMessage = encodeURIComponent('Halo Fevo Coffee! ☕✨ Saya mengunjungi website Anda dan ingin menanyakan seputar promo atau pemesanan meja.');
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneWhatsApp}&text=${waMessage}`;

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 transition-colors duration-300 overflow-x-hidden selection:bg-coffee-brown selection:text-cream text-neutral-800 dark:text-neutral-200">
      
      {/* Dynamic Navigation Header */}
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
      />

      <AnimatePresence mode="wait">
        {isAdminMode ? (
          /* WORKSPACE FOR ADMINS */
          <motion.div
            key="admin-mode"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <AdminPanel
              menuItems={menuItems}
              setMenuItems={setMenuItems}
              galleryItems={galleryItems}
              setGalleryItems={setGalleryItems}
              promos={promos}
              setPromos={setPromos}
              reviews={reviews}
              setReviews={setReviews}
            />
          </motion.div>
        ) : (
          /* WORKSPACE FOR CUSTOMERS */
          <motion.div
            key="customer-mode"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {/* Fullscreen Hero Section */}
            <Hero />

            {/* About Us section */}
            <AboutUs />

            {/* Promo coupons banner */}
            <PromoBanner promos={promos} />

            {/* Interactive Digital Menu list */}
            <DigitalMenu menuItems={menuItems} />

            {/* Customer reviews and dynamic submission */}
            <Reviews reviews={reviews} onAddReview={handleAddReview} />

            {/* Gallery Section */}
            <Gallery galleryItems={galleryItems} />

            {/* FAQs Accordion Section */}
            <FAQSection />

            {/* Contact details and Iframe Map representation */}
            <ContactAndMap />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer information bar */}
      <Footer />

      {/* FLOATING ACTION INTERACTIVE BUTTONS */}
      
      {/* Floating WhatsApp Quick Action */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 hover:scale-110 active:scale-95 text-white p-4 rounded-full shadow-2xl flex items-center justify-center space-x-2 transition-all duration-300 group cursor-pointer"
        title="Hubungi Fevo Coffee"
      >
        <MessageSquare className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out text-sm font-semibold whitespace-nowrap">
          WhatsApp Chat
        </span>
      </a>

      {/* Back to top indicator */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleScrollToTop}
            className="fixed bottom-24 right-6 z-40 bg-coffee-brown text-cream p-3.5 rounded-full shadow-xl hover:bg-coffee-dark hover:scale-105 active:scale-95 transition-all cursor-pointer"
            title="Kembali ke atas"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
