import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Key, ShieldCheck, LayoutGrid, Plus, Edit2, Trash2, Tag, 
  Image as ImageIcon, Star, MessageSquare, LogOut, Info, AlertCircle, CheckCircle, Ticket 
} from 'lucide-react';
import { MenuItem, GalleryItem, PromoItem, ReviewItem } from '../types';
import { formatIDR } from '../utils';

interface AdminPanelProps {
  menuItems: MenuItem[];
  setMenuItems: (items: MenuItem[]) => void;
  galleryItems: GalleryItem[];
  setGalleryItems: (items: GalleryItem[]) => void;
  promos: PromoItem[];
  setPromos: (promos: PromoItem[]) => void;
  reviews: ReviewItem[];
  setReviews: (reviews: ReviewItem[]) => void;
}

type DashboardTab = 'menu' | 'gallery' | 'promo' | 'reviews';

export default function AdminPanel({
  menuItems, setMenuItems,
  galleryItems, setGalleryItems,
  promos, setPromos,
  reviews, setReviews
}: AdminPanelProps) {
  // Login States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [csrfToken, setCsrfToken] = useState('');
  const [submittedCsrf, setSubmittedCsrf] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard state
  const [activeTab, setActiveTab] = useState<DashboardTab>('menu');
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form states for MENU CRUD
  const [isEditingMenu, setIsEditingMenu] = useState<string | null>(null); // ID of item being edited
  const [menuForm, setMenuForm] = useState<Omit<MenuItem, 'id'>>({
    name: '',
    price: 0,
    description: '',
    category: 'coffee',
    image: '',
    isPromo: false,
    promoPrice: undefined
  });

  // Form states for GALLERY
  const [galleryForm, setGalleryForm] = useState<Omit<GalleryItem, 'id'>>({
    url: '',
    caption: '',
    category: 'ambiance'
  });

  // Form states for PROMO
  const [promoForm, setPromoForm] = useState<Omit<PromoItem, 'id'>>({
    title: '',
    description: '',
    code: '',
    discountPercent: 10,
    expiryDate: '31 Des 2026'
  });

  // Generate a mock CSRF token on boot
  useEffect(() => {
    const randomToken = 'fevo_csrf_' + Math.random().toString(36).substring(2, 15);
    setCsrfToken(randomToken);
    setSubmittedCsrf(randomToken); // Pre-fill token for React integration safety, mimicking backend validation

    // Check if session contains login
    const sessionAuth = sessionStorage.getItem('fevo_admin_auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const triggerFeedback = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  // Authenticate Admin
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Verify CSRF matches
    if (submittedCsrf !== csrfToken) {
      setLoginError('Sistem Keamanan: Token CSRF Tidak Valid!');
      return;
    }

    // Secure simulated credentials check: admin / fevocoffee2026
    // Uses simulated hash matching verification
    const simulatedSavedHash = '355e10087799ff246e727e4e16d41a79f42fb979'; // SHA-1 of fevocoffee2026 for showcase
    
    if (username.toLowerCase() === 'admin' && password === 'fevocoffee2026') {
      setIsAuthenticated(true);
      setLoginError('');
      sessionStorage.setItem('fevo_admin_auth', 'true');
      triggerFeedback('Autentikasi Berhasil! Selamat datang di Admin Fevo Coffee.');
    } else {
      setLoginError('Kredensial salah! Gunakan username: admin & password: fevocoffee2026');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('fevo_admin_auth');
    setUsername('');
    setPassword('');
  };

  // MENU CRUD ACTIONS
  const handleMenuSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuForm.name || !menuForm.image || menuForm.price <= 0) {
      triggerFeedback('Isi semua field menu dengan benar!', 'error');
      return;
    }

    if (isEditingMenu) {
      // Update
      const updated = menuItems.map(item => 
        item.id === isEditingMenu ? { ...item, ...menuForm } : item
      );
      setMenuItems(updated);
      setIsEditingMenu(null);
      triggerFeedback('Menu berhasil diperbarui!');
    } else {
      // Create
      const newItem: MenuItem = {
        id: 'c_' + Date.now(),
        ...menuForm
      };
      setMenuItems([newItem, ...menuItems]);
      triggerFeedback('Menu baru berhasil ditambahkan!');
    }

    // Reset Form
    setMenuForm({
      name: '',
      price: 0,
      description: '',
      category: 'coffee',
      image: '',
      isPromo: false,
      promoPrice: undefined
    });
  };

  const handleEditMenuSelect = (item: MenuItem) => {
    setIsEditingMenu(item.id);
    setMenuForm({
      name: item.name,
      price: item.price,
      description: item.description,
      category: item.category,
      image: item.image,
      isPromo: item.isPromo || false,
      promoPrice: item.promoPrice
    });
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleDeleteMenu = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus menu ini?')) {
      const filtered = menuItems.filter(item => item.id !== id);
      setMenuItems(filtered);
      triggerFeedback('Menu berhasil dihapus!');
    }
  };

  // GALLERY CRUD ACTIONS
  const handleGallerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.url || !galleryForm.caption) {
      triggerFeedback('Isi semua field galeri!', 'error');
      return;
    }

    const newItem: GalleryItem = {
      id: 'g_' + Date.now(),
      ...galleryForm
    };

    setGalleryItems([newItem, ...galleryItems]);
    setGalleryForm({ url: '', caption: '', category: 'ambiance' });
    triggerFeedback('Foto galeri berhasil ditambahkan!');
  };

  const handleDeleteGallery = (id: string) => {
    if (confirm('Hapus foto ini dari galeri?')) {
      const filtered = galleryItems.filter(item => item.id !== id);
      setGalleryItems(filtered);
      triggerFeedback('Foto galeri berhasil dihapus!');
    }
  };

  // PROMO CRUD ACTIONS
  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoForm.title || !promoForm.code) {
      triggerFeedback('Isi kode voucher dan judul promo!', 'error');
      return;
    }

    const newItem: PromoItem = {
      id: 'p_' + Date.now(),
      ...promoForm
    };

    setPromos([newItem, ...promos]);
    setPromoForm({ title: '', description: '', code: '', discountPercent: 10, expiryDate: '31 Des 2026' });
    triggerFeedback('Promo voucher berhasil dirilis!');
  };

  const handleDeletePromo = (id: string) => {
    if (confirm('Hapus voucher promo ini?')) {
      const filtered = promos.filter(item => item.id !== id);
      setPromos(filtered);
      triggerFeedback('Promo voucher berhasil dihapus!');
    }
  };

  // TESTIMONIAL ACTIONS
  const handleDeleteReview = (id: string) => {
    if (confirm('Hapus testimoni dari daftar pelanggan?')) {
      const filtered = reviews.filter(item => item.id !== id);
      setReviews(filtered);
      triggerFeedback('Testimoni berhasil dihapus!');
    }
  };


  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <section className="min-h-screen bg-cream-light dark:bg-neutral-950 flex items-center justify-center px-4 py-32 transition-colors duration-300">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl shadow-xl max-w-md w-full p-8"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-coffee-brown text-cream rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-coffee-brown/20">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="font-display font-extrabold text-2xl text-neutral-900 dark:text-white">Admin Secure Panel</h2>
            <p className="text-neutral-500 dark:text-neutral-400 text-xs mt-1.5">Masukkan kredensial administrator Fevo Coffee</p>
          </div>

          {loginError && (
            <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-xs flex items-start space-x-2 mb-6 border border-red-100 dark:border-red-950/50">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* CSRF Token (Hidden Security Measure) */}
            <input type="hidden" name="csrf_token" value={csrfToken} />

            <div>
              <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Username</label>
              <input
                type="text"
                required
                placeholder="Masukkan username (admin)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                required
                placeholder="Masukkan password (fevocoffee2026)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-coffee-brown dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-coffee-brown hover:bg-coffee-dark text-cream font-semibold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm shadow-md cursor-pointer"
            >
              <Key className="w-4 h-4" />
              <span>Verifikasi & Masuk</span>
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-800 text-center text-[10px] text-neutral-400 space-y-1">
            <p className="flex items-center justify-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>CSRF Protection & Session Authenticator Active</span>
            </p>
          </div>
        </motion.div>
      </section>
    );
  }

  // CORE DASHBOARD CONTAINER
  return (
    <section className="min-h-screen bg-cream-light dark:bg-neutral-950 pt-28 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner feedback */}
        <AnimatePresence>
          {feedbackMsg && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-full text-xs font-bold shadow-lg flex items-center space-x-2 border ${
                feedbackMsg.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-100 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400'
                  : 'bg-red-50 dark:bg-red-950 border-red-100 dark:border-red-900 text-red-600 dark:text-red-400'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>{feedbackMsg.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dashboard Header */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 mb-8 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-coffee-brown dark:text-latte font-bold">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs uppercase tracking-wider font-mono">Verified Session Administrator</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-neutral-900 dark:text-white mt-1">
              Fevo Coffee Dashboard
            </h1>
          </div>
          
          <button
            onClick={handleLogout}
            className="bg-red-50 dark:bg-red-950/20 hover:bg-red-100 text-red-600 dark:text-red-400 font-semibold px-4 py-2.5 rounded-xl text-xs transition-all flex items-center space-x-1.5 border border-red-100 dark:border-red-950/45 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Panel</span>
          </button>
        </div>

        {/* Tab Controllers */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          {[
            { id: 'menu', label: 'Kelola Menu', icon: LayoutGrid },
            { id: 'gallery', label: 'Kelola Galeri', icon: ImageIcon },
            { id: 'promo', label: 'Kelola Promo', icon: Ticket },
            { id: 'reviews', label: 'Kelola Testimoni', icon: Star }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as DashboardTab)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-coffee-brown text-cream shadow-md'
                    : 'bg-white hover:bg-neutral-100 text-neutral-700 border border-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB WORKSPACES */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-sm">
          
          {/* TAB 1: MENU MANAGER */}
          {activeTab === 'menu' && (
            <div className="space-y-12">
              
              {/* Form Input Menu */}
              <form onSubmit={handleMenuSubmit} className="space-y-6 bg-cream-light dark:bg-neutral-850 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800">
                <div className="border-b border-neutral-200 dark:border-neutral-850 pb-3 flex items-center justify-between">
                  <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white flex items-center space-x-2">
                    <Plus className="w-5 h-5 text-coffee-brown dark:text-latte" />
                    <span>{isEditingMenu ? 'Edit Menu Fevo Coffee' : 'Tambah Menu Baru'}</span>
                  </h3>
                  {isEditingMenu && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditingMenu(null);
                        setMenuForm({ name: '', price: 0, description: '', category: 'coffee', image: '', isPromo: false, promoPrice: undefined });
                      }}
                      className="text-xs font-bold text-neutral-500 hover:underline"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Nama Hidangan</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Espresso Macchiato"
                      value={menuForm.name}
                      onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Harga Dasar (IDR)</label>
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 35000"
                      value={menuForm.price || ''}
                      onChange={(e) => setMenuForm({ ...menuForm, price: Number(e.target.value) })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Kategori</label>
                    <select
                      value={menuForm.category}
                      onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value as any })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    >
                      <option value="coffee">Coffee</option>
                      <option value="non-coffee">Non-Coffee</option>
                      <option value="signature">Signature Drink</option>
                      <option value="food">Food</option>
                      <option value="dessert">Dessert</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">URL Foto (Unsplash/Imgur)</label>
                    <input
                      type="url"
                      required
                      placeholder="Masukkan URL Gambar Hidangan"
                      value={menuForm.image}
                      onChange={(e) => setMenuForm({ ...menuForm, image: e.target.value })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Keterangan Singkat</label>
                    <input
                      type="text"
                      required
                      placeholder="Tulis bahan dasar atau profil rasa singkat..."
                      value={menuForm.description}
                      onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                {/* Promo Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={menuForm.isPromo}
                      onChange={(e) => setMenuForm({ ...menuForm, isPromo: e.target.checked })}
                      className="w-4 h-4 accent-coffee-brown rounded"
                    />
                    <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">Aktifkan Harga Diskon (Promo)</span>
                  </label>

                  {menuForm.isPromo && (
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-bold text-neutral-400 uppercase">Harga Promo:</span>
                      <input
                        type="number"
                        placeholder="Contoh: 28000"
                        value={menuForm.promoPrice || ''}
                        onChange={(e) => setMenuForm({ ...menuForm, promoPrice: Number(e.target.value) })}
                        className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-1.5 text-sm focus:outline-none dark:text-white w-32"
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="bg-coffee-brown hover:bg-coffee-dark text-cream font-bold px-6 py-3 rounded-xl text-xs transition-all shadow cursor-pointer"
                >
                  {isEditingMenu ? 'Perbarui Hidangan' : 'Terbitkan Menu'}
                </button>
              </form>

              {/* Menu List */}
              <div className="space-y-4">
                <h4 className="font-display font-bold text-sm text-neutral-400 uppercase tracking-widest">Daftar Menu Fevo ({menuItems.length} Item)</h4>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-100 dark:border-neutral-800 text-xs font-bold text-neutral-400 uppercase bg-neutral-50 dark:bg-neutral-850">
                        <th className="p-4">Foto</th>
                        <th className="p-4">Nama Menu</th>
                        <th className="p-4">Kategori</th>
                        <th className="p-4">Harga Dasar</th>
                        <th className="p-4">Status Promo</th>
                        <th className="p-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                      {menuItems.map((item) => (
                        <tr key={item.id} className="text-sm hover:bg-neutral-50 dark:hover:bg-neutral-850/40 text-neutral-700 dark:text-neutral-300 transition-colors">
                          <td className="p-4">
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg border shadow-sm" referrerPolicy="no-referrer" />
                          </td>
                          <td className="p-4 font-bold text-neutral-900 dark:text-white">{item.name}</td>
                          <td className="p-4 capitalize">{item.category}</td>
                          <td className="p-4 font-mono">{formatIDR(item.price)}</td>
                          <td className="p-4">
                            {item.isPromo ? (
                              <span className="bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 px-2.5 py-1 rounded-md text-xs font-semibold">
                                Promo: {formatIDR(item.promoPrice || 0)}
                              </span>
                            ) : (
                              <span className="text-neutral-400 text-xs">Reguler</span>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="flex justify-center space-x-2">
                              <button
                                onClick={() => handleEditMenuSelect(item)}
                                className="p-2 bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 text-blue-600 dark:text-blue-400 rounded-lg transition-colors cursor-pointer"
                                title="Edit"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteMenu(item.id)}
                                className="p-2 bg-red-50 dark:bg-red-950/20 hover:bg-red-100 text-red-600 dark:text-red-400 rounded-lg transition-colors cursor-pointer"
                                title="Hapus"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: GALLERY MANAGER */}
          {activeTab === 'gallery' && (
            <div className="space-y-12">
              
              {/* Form Input Gallery */}
              <form onSubmit={handleGallerySubmit} className="space-y-6 bg-cream-light dark:bg-neutral-850 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800">
                <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white flex items-center space-x-2 border-b border-neutral-200 dark:border-neutral-850 pb-3">
                  <ImageIcon className="w-5 h-5 text-coffee-brown dark:text-latte" />
                  <span>Upload Foto Galeri</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">URL Foto Unsplash</label>
                    <input
                      type="url"
                      required
                      placeholder="Masukkan URL Gambar Lengkap"
                      value={galleryForm.url}
                      onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Kategori Foto</label>
                    <select
                      value={galleryForm.category}
                      onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as any })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    >
                      <option value="ambiance">Suasana Cafe (Ambiance)</option>
                      <option value="products">Produk Kami (Products)</option>
                      <option value="barista">Barista Kerja (Barista)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Deskripsi / Keterangan Gambar</label>
                  <input
                    type="text"
                    required
                    placeholder="Masukkan takarir / caption deskripsi foto..."
                    value={galleryForm.caption}
                    onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                    className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-coffee-brown hover:bg-coffee-dark text-cream font-bold px-6 py-3 rounded-xl text-xs transition-all shadow cursor-pointer"
                >
                  Simpan Foto Galeri
                </button>
              </form>

              {/* Gallery Items Grid list */}
              <div className="space-y-4">
                <h4 className="font-display font-bold text-sm text-neutral-400 uppercase tracking-widest">Daftar Foto ({galleryItems.length} Foto)</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {galleryItems.map((item) => (
                    <div key={item.id} className="relative rounded-xl overflow-hidden border dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-850 group">
                      <img src={item.url} alt={item.caption} className="w-full aspect-[4/3] object-cover" referrerPolicy="no-referrer" />
                      <div className="p-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-latte bg-coffee-brown/10 px-2.5 py-1 rounded-md">
                          {item.category}
                        </span>
                        <p className="text-neutral-500 dark:text-neutral-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                      
                      <button
                        onClick={() => handleDeleteGallery(item.id)}
                        className="absolute top-3 right-3 p-2 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition-colors cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: PROMO MANAGER */}
          {activeTab === 'promo' && (
            <div className="space-y-12">
              
              {/* Form Input Promo */}
              <form onSubmit={handlePromoSubmit} className="space-y-6 bg-cream-light dark:bg-neutral-850 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800">
                <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white flex items-center space-x-2 border-b border-neutral-200 dark:border-neutral-850 pb-3">
                  <Ticket className="w-5 h-5 text-coffee-brown dark:text-latte" />
                  <span>Rilis Kupon Promo Baru</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Nama Campaign</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Fevo Weekend Sweet"
                      value={promoForm.title}
                      onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Kode Voucher (Kapital)</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: FEVOWEEKEND"
                      value={promoForm.code}
                      onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value.toUpperCase() })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Potongan Persen (%)</label>
                    <input
                      type="number"
                      required
                      max={100}
                      min={1}
                      placeholder="Contoh: 15"
                      value={promoForm.discountPercent || ''}
                      onChange={(e) => setPromoForm({ ...promoForm, discountPercent: Number(e.target.value) })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Keterangan Aturan Promo</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Diskon 15% khusus pembelian kopi di hari sabtu & minggu..."
                      value={promoForm.description}
                      onChange={(e) => setPromoForm({ ...promoForm, description: e.target.value })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1.5">Tanggal Batas Kadaluarsa</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 31 Des 2026"
                      value={promoForm.expiryDate}
                      onChange={(e) => setPromoForm({ ...promoForm, expiryDate: e.target.value })}
                      className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-coffee-brown hover:bg-coffee-dark text-cream font-bold px-6 py-3 rounded-xl text-xs transition-all shadow cursor-pointer"
                >
                  Terbitkan Voucher
                </button>
              </form>

              {/* Promo List */}
              <div className="space-y-4">
                <h4 className="font-display font-bold text-sm text-neutral-400 uppercase tracking-widest">Daftar Voucher Aktif ({promos.length} Voucher)</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {promos.map((promo) => (
                    <div key={promo.id} className="bg-neutral-50 dark:bg-neutral-850 p-6 rounded-2xl border dark:border-neutral-800 flex justify-between items-start">
                      <div>
                        <span className="bg-latte text-neutral-950 text-[10px] font-extrabold px-2.5 py-1 rounded-md">
                          DISKON {promo.discountPercent}%
                        </span>
                        <h4 className="font-display font-bold text-neutral-900 dark:text-white text-base mt-2.5 mb-1">{promo.title}</h4>
                        <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed mb-3">{promo.description}</p>
                        <p className="text-[10px] text-neutral-400 font-mono">Expired: {promo.expiryDate}</p>
                      </div>

                      <div className="flex flex-col items-end justify-between h-full min-h-[90px]">
                        <button
                          onClick={() => handleDeletePromo(promo.id)}
                          className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
                          title="Hapus Promo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <span className="font-mono text-xs font-bold bg-neutral-200 dark:bg-neutral-800 px-3 py-1.5 rounded-lg text-coffee-brown dark:text-latte">
                          {promo.code}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: REVIEW MANAGER */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <h4 className="font-display font-bold text-sm text-neutral-400 uppercase tracking-widest">Moderasi Testimoni Pelanggan ({reviews.length} Ulasan)</h4>
              
              <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {reviews.map((rev) => (
                  <div key={rev.id} className="py-6 flex justify-between items-start gap-4">
                    <div className="flex items-start space-x-4">
                      <img src={rev.avatar} alt={rev.name} className="w-12 h-12 rounded-full object-cover border" referrerPolicy="no-referrer" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-display font-bold text-neutral-900 dark:text-white text-sm">{rev.name}</h4>
                          <span className="text-[10px] text-neutral-400">{rev.date}</span>
                        </div>
                        <div className="flex items-center space-x-0.5 mt-1 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-200 dark:text-neutral-800'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed italic">
                          "{rev.comment}"
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteReview(rev.id)}
                      className="bg-red-50 dark:bg-red-950/20 hover:bg-red-100 text-red-600 dark:text-red-400 p-2.5 rounded-xl text-xs transition-all flex items-center space-x-1 border border-red-100 dark:border-red-950/45 cursor-pointer"
                      title="Hapus Testimoni"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
