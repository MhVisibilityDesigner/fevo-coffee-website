import { MenuItem, ReviewItem, GalleryItem, PromoItem } from './types';
import { INITIAL_MENU, INITIAL_REVIEWS, INITIAL_GALLERY, INITIAL_PROMOS } from './data';

export function getPersistedMenu(): MenuItem[] {
  const data = localStorage.getItem('fevo_menu');
  if (!data) {
    localStorage.setItem('fevo_menu', JSON.stringify(INITIAL_MENU));
    return INITIAL_MENU;
  }
  return JSON.parse(data);
}

export function savePersistedMenu(menu: MenuItem[]): void {
  localStorage.setItem('fevo_menu', JSON.stringify(menu));
}

export function getPersistedReviews(): ReviewItem[] {
  const data = localStorage.getItem('fevo_reviews');
  if (!data) {
    localStorage.setItem('fevo_reviews', JSON.stringify(INITIAL_REVIEWS));
    return INITIAL_REVIEWS;
  }
  return JSON.parse(data);
}

export function savePersistedReviews(reviews: ReviewItem[]): void {
  localStorage.setItem('fevo_reviews', JSON.stringify(reviews));
}

export function getPersistedGallery(): GalleryItem[] {
  const data = localStorage.getItem('fevo_gallery');
  if (!data) {
    localStorage.setItem('fevo_gallery', JSON.stringify(INITIAL_GALLERY));
    return INITIAL_GALLERY;
  }
  return JSON.parse(data);
}

export function savePersistedGallery(gallery: GalleryItem[]): void {
  localStorage.setItem('fevo_gallery', JSON.stringify(gallery));
}

export function getPersistedPromos(): PromoItem[] {
  const data = localStorage.getItem('fevo_promos');
  if (!data) {
    localStorage.setItem('fevo_promos', JSON.stringify(INITIAL_PROMOS));
    return INITIAL_PROMOS;
  }
  return JSON.parse(data);
}

export function savePersistedPromos(promos: PromoItem[]): void {
  localStorage.setItem('fevo_promos', JSON.stringify(promos));
}

// Format price to IDR
export function formatIDR(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
}
