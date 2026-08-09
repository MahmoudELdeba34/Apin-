import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CartLine, Product, PromoCode } from '../models/models';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

const DEFAULT_PROMOS: PromoCode[] = [
  { id: 1, code: 'ALPINE20', discount: 20 },
  { id: 2, code: 'ALPINE10', discount: 10 },
  { id: 3, code: 'VIP50', discount: 50 }
];

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  private cartSignal = signal<CartLine[]>([]);
  promosSignal = signal<PromoCode[]>(DEFAULT_PROMOS);
  
  isCartOpen = signal(false);
  isCheckoutOpen = signal(false);

  appliedPromoCode = signal<string>('ALPINE20');
  discountPercentage = signal<number>(20);

  constructor() {
    this.loadFromStorage();
    this.loadPromos();
    this.loadCartFromServer();
  }

  get cartItems() {
    return this.cartSignal;
  }

  get cart() {
    return this.cartSignal;
  }

  get promoCodes() {
    return this.promosSignal;
  }

  cartCount = computed(() => this.cartSignal().reduce((sum, item) => sum + item.qty, 0));
  subtotal = computed(() => this.cartSignal().reduce((sum, item) => sum + (item.qty * item.price), 0));
  cartTotal = computed(() => this.subtotal());

  discountAmount = computed(() => {
    if (!this.auth.user() || !this.appliedPromoCode() || this.discountPercentage() <= 0) return 0;
    return (this.subtotal() * (this.discountPercentage() / 100));
  });

  finalTotal = computed(() => {
    return Math.max(0, this.subtotal() - this.discountAmount());
  });

  loadPromos() {
    this.http.get<PromoCode[]>(`${this.apiUrl}/promocodes`).subscribe({
      next: (list) => {
        if (list && list.length > 0) {
          this.promosSignal.set(list);
          this.savePromosToStorage(list);
        }
      },
      error: () => {
        console.warn('Backend API unreachable, using cached promo codes');
        if (isPlatformBrowser(this.platformId)) {
          const cached = localStorage.getItem('alpine_promos');
          if (cached) {
            try {
              const parsed = JSON.parse(cached);
              if (Array.isArray(parsed) && parsed.length > 0) {
                this.promosSignal.set(parsed);
              }
            } catch (e) {
              console.error(e);
            }
          }
        }
      }
    });
  }

  private auth = inject(AuthService);

  applyPromo(code: string): { success: boolean; message: string } {
    if (!this.auth.user()) {
      return { success: false, message: 'You must be signed in to use promo codes' };
    }

    const formatted = code.trim().toUpperCase().replace(/\s+/g, '');
    const found = this.promosSignal().find(p => p.code.trim().toUpperCase().replace(/\s+/g, '') === formatted);
    
    if (found) {
      this.appliedPromoCode.set(found.code);
      this.discountPercentage.set(found.discount);
      return { success: true, message: `${found.discount}% Discount (${found.code}) applied!` };
    } else if (formatted === 'WELCOME20' || formatted === 'ALPINE20') {
      this.appliedPromoCode.set('ALPINE20');
      this.discountPercentage.set(20);
      return { success: true, message: '20% ALPINE Welcome Discount applied!' };
    } else {
      return { success: false, message: 'Invalid or expired promo code' };
    }
  }

  addPromoCode(code: string, discount: number) {
    const formattedCode = code.trim().toUpperCase().replace(/\s+/g, '');
    let token = '';
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('alpine_token') || '';
    }
    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });

    this.http.post<PromoCode>(`${this.apiUrl}/promocodes`, { code: formattedCode, discount }, { headers }).subscribe({
      next: (newPromo) => {
        this.promosSignal.update(list => [newPromo, ...list]);
        this.savePromosToStorage(this.promosSignal());
      },
      error: (err) => {
        console.warn('Server offline, adding promo code locally', err);
        const localPromo: PromoCode = { id: Date.now(), code: formattedCode, discount };
        this.promosSignal.update(list => [localPromo, ...list]);
        this.savePromosToStorage(this.promosSignal());
      }
    });
  }

  deletePromoCode(id: number | string) {
    let token = '';
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('alpine_token') || '';
    }
    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });

    this.http.delete(`${this.apiUrl}/promocodes/${id}`, { headers }).subscribe({
      next: () => {
        this.promosSignal.update(list => list.filter(p => p.id !== id));
        this.savePromosToStorage(this.promosSignal());
      },
      error: (err) => {
        console.warn('Server offline, deleting promo code locally', err);
        this.promosSignal.update(list => list.filter(p => p.id !== id));
        this.savePromosToStorage(this.promosSignal());
      }
    });
  }

  removePromo() {
    this.appliedPromoCode.set('');
    this.discountPercentage.set(0);
  }

  private getHeaders(): HttpHeaders {
    let token = '';
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('alpine_token') || '';
    }
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }

  loadCartFromServer() {
    const token = isPlatformBrowser(this.platformId) ? localStorage.getItem('alpine_token') : null;
    if (!token) return; // not logged in
    this.http.get<{ productId: string; qty: number }[]>(`${this.apiUrl}/cart`, { headers: this.getHeaders() }).subscribe({
      next: (rows) => {
        if (!rows || rows.length === 0) return;
        // Merge server cart IDs+qty with current local product data
        const current = this.cartSignal();
        rows.forEach(row => {
          const existing = current.find(c => String(c.id) === String(row.productId));
          if (existing) {
            this.cartSignal.update(cart =>
              cart.map(c => String(c.id) === String(row.productId) ? { ...c, qty: row.qty } : c)
            );
          }
          // If product not in local cache yet, we just keep qty noted; it gets resolved when product data loads
        });
        this.saveToStorage();
      },
      error: () => {} // fallback to localStorage
    });
  }

  private loadFromStorage() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const saved = localStorage.getItem('alpine_cart');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            this.cartSignal.set(parsed);
          }
        }
      } catch (e) {
        console.error('Failed to load cart from localStorage', e);
      }
    }
  }

  private saveToStorage() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('alpine_cart', JSON.stringify(this.cartSignal()));
      } catch (e) {
        console.error('Failed to save cart to localStorage', e);
      }
    }
  }

  private savePromosToStorage(promos: PromoCode[]) {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('alpine_promos', JSON.stringify(promos));
      } catch (e) {
        console.error(e);
      }
    }
  }

  addToCart(product: Product, qty: number = 1) {
    this.cartSignal.update(cart => {
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
        return cart.map(item =>
          item.id === product.id
            ? { ...item, qty: Math.min(item.qty + qty, product.stock) }
            : item
        );
      }
      return [...cart, { ...product, qty: Math.min(qty, product.stock) }];
    });
    this.saveToStorage();
    // Sync to server
    const finalQty = this.cartSignal().find(c => String(c.id) === String(product.id))?.qty ?? qty;
    this.http.post(`${this.apiUrl}/cart`, { productId: String(product.id), qty: finalQty }, { headers: this.getHeaders() }).subscribe({
      error: (err) => console.warn('Cart add: server error (saved locally)', err)
    });
  }

  updateQty(id: number | string, qty: number) {
    this.cartSignal.update(cart => {
      if (qty <= 0) {
        return cart.filter(item => item.id !== id);
      }
      return cart.map(item => item.id === id ? { ...item, qty } : item);
    });
    this.saveToStorage();
    if (qty <= 0) {
      this.http.delete(`${this.apiUrl}/cart/${id}`, { headers: this.getHeaders() }).subscribe({
        error: (err) => console.warn('Cart delete: server error (removed locally)', err)
      });
    } else {
      this.http.post(`${this.apiUrl}/cart`, { productId: String(id), qty }, { headers: this.getHeaders() }).subscribe({
        error: (err) => console.warn('Cart update: server error (saved locally)', err)
      });
    }
  }

  removeFromCart(id: number | string) {
    this.cartSignal.update(cart => cart.filter(item => item.id !== id));
    this.saveToStorage();
    this.http.delete(`${this.apiUrl}/cart/${id}`, { headers: this.getHeaders() }).subscribe({
      error: (err) => console.warn('Cart remove: server error (removed locally)', err)
    });
  }

  clearCart() {
    this.cartSignal.set([]);
    this.saveToStorage();
    this.http.delete(`${this.apiUrl}/cart`, { headers: this.getHeaders() }).subscribe({
      error: (err) => console.warn('Cart clear: server error (cleared locally)', err)
    });
  }
}
