import { MenuItem, ReviewItem, GalleryItem, PromoItem, FAQItem } from './types';

export const INITIAL_MENU: MenuItem[] = [
  // COFFEE
  {
    id: 'c1',
    name: 'Espresso Single Shot',
    price: 25000,
    description: 'Ekstraksi kopi murni konsentrasi tinggi dengan crema keemasan yang tebal dan aroma yang intens.',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-151097252790b-af4f902673a1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c2',
    name: 'Fevo Cafe Latte',
    price: 35000,
    description: 'Paduan espresso premium khas Fevo dengan susu steamed lembut dan lapisan foam tipis di atasnya.',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c3',
    name: 'Classic Cappuccino',
    price: 35000,
    description: 'Keseimbangan sempurna antara espresso premium, susu hangat, dan foam tebal bertabur cokelat bubuk.',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c4',
    name: 'Americano',
    price: 28000,
    description: 'Espresso shot ganda yang dilarutkan dengan air panas menghasilkan rasa yang kuat dan bersih.',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=600&q=80'
  },

  // NON COFFEE
  {
    id: 'nc1',
    name: 'Uji Matcha Latte',
    price: 38000,
    description: 'Matcha otentik berkualitas tinggi dari Uji, Jepang, disajikan dengan susu segar yang creamy.',
    category: 'non-coffee',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'nc2',
    name: 'Signature Dark Chocolate',
    price: 36000,
    description: 'Kakao hitam pekat premium yang dilarutkan dengan susu hangat menghasilkan sensasi manis-pahit yang elegan.',
    category: 'non-coffee',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'nc3',
    name: 'Iced Peach Earl Grey',
    price: 32000,
    description: 'Teh Earl Grey aromatik berpadu dengan sirup persik manis alami dan potongan buah persik segar.',
    category: 'non-coffee',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80'
  },

  // SIGNATURE
  {
    id: 's1',
    name: 'Fevo Palm Sugar Coffee',
    price: 38000,
    description: 'Kopi susu khas Fevo dengan paduan gula aren organik pilihan dan aroma pandan yang khas.',
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    isPromo: true,
    promoPrice: 29000
  },
  {
    id: 's2',
    name: 'Avocado Coffee Cream',
    price: 45000,
    description: 'Jus alpukat mentega segar berlapis espresso shot, es krim vanilla premium, dan taburan cokelat parut.',
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1594911774802-8822a707c93e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 's3',
    name: 'Salted Caramel Macchiato',
    price: 42000,
    description: 'Espresso berlapis susu, sirup vanilla, disiram saus caramel asin buatan sendiri di atas foam lembut.',
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80'
  },

  // FOOD
  {
    id: 'f1',
    name: 'Butter Croissant',
    price: 28000,
    description: 'Pastry khas Perancis yang berlapis-lapis, renyah di luar, sangat empuk dan kaya rasa mentega di dalam.',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    isPromo: true,
    promoPrice: 22000
  },
  {
    id: 'f2',
    name: 'Fevo Club Sandwich',
    price: 45000,
    description: 'Roti panggang isi dada ayam asap, telur mata sapi, keju cheddar, selada segar, tomat, dan saus mayo khusus.',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=600&q=80'
  },

  // DESSERT
  {
    id: 'd1',
    name: 'Classic Espresso Tiramisu',
    price: 40000,
    description: 'Kue tiramisu klasik Italia yang direndam espresso Fevo, krim mascarpone lembut, dan taburan cokelat bubuk pekat.',
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'd2',
    name: 'Chocolate Lava Cake',
    price: 38000,
    description: 'Kue cokelat panggang hangat dengan cokelat Belgia cair yang meleleh saat dipotong, disajikan dengan es krim vanilla.',
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80'
  }
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Budi Santoso',
    rating: 5,
    comment: 'Fevo Palm Sugar Coffee benar-benar juara! Kopinya berasa, manis arennya pas ga bikin enek. Tempatnya juga estetik banget buat foto dan WFH.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    date: '2 hari yang lalu'
  },
  {
    id: 'r2',
    name: 'Amelia Wijaya',
    rating: 5,
    comment: 'Suka banget sama Tiramisu mereka! Lembut dan rasa espressonya meresap banget. Baristanya ramah-ramah dan pelayanannya cepat walaupun lagi ramai.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    date: '1 minggu yang lalu'
  },
  {
    id: 'r3',
    name: 'Rian Hidayat',
    rating: 4,
    comment: 'Tempat kopi andalan di Tanjung Priok. Croissant mereka selalu segar dan renyah. Cappuccino-nya dapet microfoam yang pas banget. Recommended!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    date: '3 minggu yang lalu'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    caption: 'Suasana interior Fevo Coffee yang hangat, nyaman, dan berdesain modern minimalis.',
    category: 'ambiance'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
    caption: 'Sudut tempat duduk favorit untuk bekerja, bersantai, atau berdiskusi santai.',
    category: 'ambiance'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80',
    caption: 'Biji kopi pilihan Nusantara berkualitas tinggi yang dipanggang dengan presisi tinggi.',
    category: 'products'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    caption: 'Barista profesional kami yang menyeduh setiap cangkir dengan penuh cinta dan keahlian.',
    category: 'barista'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
    caption: 'Kombinasi latte art cantik dan cangkir keramik premium yang menambah kenyamanan menikmati kopi.',
    category: 'products'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=800&q=80',
    caption: 'Proses manual brew pour-over v60 untuk mengeluarkan profil rasa orisinil biji kopi single origin.',
    category: 'barista'
  }
];

export const INITIAL_PROMOS: PromoItem[] = [
  {
    id: 'p1',
    title: 'Fevo Morning Brew Delight',
    description: 'Dapatkan diskon 20% untuk semua pembelian Coffee di bawah jam 10.00 WIB pagi.',
    code: 'FEVOMORNING20',
    discountPercent: 20,
    expiryDate: '31 Des 2026'
  },
  {
    id: 'p2',
    title: 'Monday Coffee Booster',
    description: 'Promo Buy 1 Get 1 Free untuk Fevo Palm Sugar Coffee setiap hari Senin.',
    code: 'FEVOMONDAYBOGO',
    discountPercent: 50,
    expiryDate: '31 Des 2026'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'Apakah Fevo Coffee menyediakan layanan pesan antar?',
    answer: 'Ya, kami menyediakan layanan Dine In, Take Away, dan Delivery Order. Anda bisa melakukan pemesanan via WhatsApp atau layanan ojek online favorit Anda.'
  },
  {
    question: 'Apakah biji kopi Fevo Coffee bisa dibeli untuk diseduh di rumah?',
    answer: 'Tentu saja! Kami menjual house blend dan biji kopi single origin Nusantara dalam kemasan 100g, 250g, dan 500g. Barista kami juga bisa membantu menggilingnya sesuai metode seduh Anda.'
  },
  {
    question: 'Apakah ada fasilitas colokan listrik dan Wi-Fi gratis?',
    answer: 'Sangat ada! Kami menyediakan koneksi Wi-Fi berkecepatan tinggi dan stopkontak listrik yang merata di hampir semua meja untuk mendukung kenyamanan kerja (WFH) Anda.'
  },
  {
    question: 'Di mana lokasi tepat Fevo Coffee?',
    answer: 'Kami berlokasi di Jl. Mundu No.25, RT.12/RW.11, Lagoa, Tanjung Priok, Jakarta Utara. Lokasi kami sangat mudah diakses dan memiliki lahan parkir yang memadai.'
  }
];
