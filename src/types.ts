export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'coffee' | 'non-coffee' | 'signature' | 'food' | 'dessert';
  image: string;
  isPromo?: boolean;
  promoPrice?: number;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: 'ambiance' | 'products' | 'barista';
}

export interface PromoItem {
  id: string;
  title: string;
  description: string;
  code: string;
  discountPercent: number;
  expiryDate: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
