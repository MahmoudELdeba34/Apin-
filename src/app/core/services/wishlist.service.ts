import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  private wishlistIdsSignal = signal<Array<number | string>>([]);

  constructor() {
    this.loadFromStorage();
    this.loadFromServer();
  }

  get wishlistIds() {
    return this.wishlistIdsSignal;
  }

  wishlistCount = computed(() => this.wishlistIdsSignal().length);

  isInWishlist(id: number | string): boolean {
    return this.wishlistIdsSignal().some(item => String(item) === String(id));
  }

  toggleWishlist(id: number | string): boolean {
    const exists = this.isInWishlist(id);
    if (exists) {
      this.wishlistIdsSignal.update(list => list.filter(item => String(item) !== String(id)));
      this.saveToStorage();
      this.deleteFromServer(id);
      return false;
    } else {
      this.wishlistIdsSignal.update(list => [...list, id]);
      this.saveToStorage();
      this.addToServer(id);
      return true;
    }
  }

  private getHeaders(): HttpHeaders {
    let token = '';
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('alpine_token') || '';
    }
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }

  private loadFromServer() {
    const token = isPlatformBrowser(this.platformId) ? localStorage.getItem('alpine_token') : null;
    if (!token) return; // not logged in — use localStorage only
    this.http.get<string[]>(`${this.apiUrl}/wishlist`, { headers: this.getHeaders() }).subscribe({
      next: (ids) => {
        if (ids && ids.length > 0) {
          // Merge server list with any local items
          const merged = Array.from(new Set([...ids, ...this.wishlistIdsSignal().map(String)]));
          this.wishlistIdsSignal.set(merged);
          this.saveToStorage();
        }
      },
      error: () => {} // fallback to localStorage already loaded
    });
  }

  private addToServer(id: number | string) {
    const token = isPlatformBrowser(this.platformId) ? localStorage.getItem('alpine_token') : null;
    if (!token) return;
    this.http.post(`${this.apiUrl}/wishlist`, { productId: String(id) }, { headers: this.getHeaders() }).subscribe({
      error: (err) => console.warn('Wishlist add: server error (saved locally)', err)
    });
  }

  private deleteFromServer(id: number | string) {
    const token = isPlatformBrowser(this.platformId) ? localStorage.getItem('alpine_token') : null;
    if (!token) return;
    this.http.delete(`${this.apiUrl}/wishlist/${id}`, { headers: this.getHeaders() }).subscribe({
      error: (err) => console.warn('Wishlist delete: server error (removed locally)', err)
    });
  }

  private loadFromStorage() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const saved = localStorage.getItem('alpine_wishlist');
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
        localStorage.setItem('alpine_wishlist', JSON.stringify(this.wishlistIdsSignal()));
      } catch (e) {
        console.error('Failed to save wishlist to localStorage', e);
      }
    }
  }
}
