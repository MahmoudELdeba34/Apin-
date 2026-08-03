import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private platformId = inject(PLATFORM_ID);
  private wishlistIdsSignal = signal<Array<number | string>>([]);

  constructor() {
    this.loadFromStorage();
  }

  get wishlistIds() {
    return this.wishlistIdsSignal;
  }

  wishlistCount = computed(() => this.wishlistIdsSignal().length);

  isInWishlist(id: number | string): boolean {
    return this.wishlistIdsSignal().some(item => String(item) === String(id));
  }

  toggleWishlist(id: number | string): boolean {
    let added = false;
    this.wishlistIdsSignal.update(list => {
      const exists = list.some(item => String(item) === String(id));
      if (exists) {
        added = false;
        return list.filter(item => String(item) !== String(id));
      } else {
        added = true;
        return [...list, id];
      }
    });
    this.saveToStorage();
    return added;
  }

  private loadFromStorage() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const saved = localStorage.getItem('alpin_wishlist');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            this.wishlistIdsSignal.set(parsed);
          }
        }
      } catch (e) {
        console.error('Failed to load wishlist from localStorage', e);
      }
    }
  }

  private saveToStorage() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('alpin_wishlist', JSON.stringify(this.wishlistIdsSignal()));
      } catch (e) {
        console.error('Failed to save wishlist to localStorage', e);
      }
    }
  }
}
