import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Product, Order } from '../models/models';
import { of } from 'rxjs';

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 1,
    seed: 1,
    name: 'Submariner Date',
    brand: 'Rolex',
    collection: 'Submariner',
    price: 1850,
    stock: 5,
    caseSize: '41mm Oystersteel',
    movement: 'Perpetual, mechanical, self-winding',
    water: '300m',
    strap: 'Oyster, flat three-piece links',
    description: "The archetype of the diver's watch. Unidirectional rotatable bezel with Cerachrom insert. A true icon of the deep.",
    image: 'http://localhost:3000/images/rolex_submariner.jpg',
    images: ['http://localhost:3000/images/rolex_submariner.jpg']
  },
  {
    id: 2,
    seed: 4,
    name: 'Cosmograph Daytona',
    brand: 'Rolex',
    collection: 'Daytona',
    price: 2150,
    stock: 2,
    caseSize: '40mm Oystersteel',
    movement: 'Perpetual, mechanical chronograph',
    water: '100m',
    strap: 'Oyster, flat three-piece links',
    description: 'Born to race. Features a tachymetric scale, three counters and pushers. The ultimate tool watch for those with a passion for driving and speed.',
    image: 'http://localhost:3000/images/rolex_daytona.jpg',
    images: ['http://localhost:3000/images/rolex_daytona.jpg']
  },
  {
    id: 3,
    seed: 7,
    name: 'Datejust 36',
    brand: 'Rolex',
    collection: 'Datejust',
    price: 1650,
    stock: 12,
    caseSize: '36mm Oystersteel and white gold',
    movement: 'Perpetual, mechanical, self-winding',
    water: '100m',
    strap: 'Jubilee, five-piece links',
    description: 'The classic watch of reference. Fluted bezel, Cyclops lens over the date, and a timeless design that spans eras.',
    image: 'http://localhost:3000/images/rolex_datejust.jpg',
    images: ['http://localhost:3000/images/rolex_datejust.jpg']
  },
  {
    id: 4,
    seed: 9,
    name: 'GMT-Master II (Batman)',
    brand: 'Rolex',
    collection: 'GMT-Master II',
    price: 1950,
    stock: 4,
    caseSize: '40mm Oystersteel',
    movement: 'Perpetual, mechanical, self-winding, GMT function',
    water: '100m',
    strap: 'Jubilee, five-piece links',
    description: 'Designed to show the time in two different time zones simultaneously. The cosmopolitan watch par excellence.',
    image: 'http://localhost:3000/images/rolex_gmt_batman.jpg',
    images: ['http://localhost:3000/images/rolex_gmt_batman.jpg']
  },
  {
    id: 5,
    seed: 2,
    name: 'Day-Date 40',
    collection: 'Rolex',
    price: 2250,
    stock: 1,
    caseSize: '40mm 18 ct yellow gold',
    movement: 'Perpetual, mechanical, self-winding',
    water: '100m',
    strap: 'President, semi-circular three-piece links',
    description: 'The ultimate prestige watch. The first watch to indicate the day of the week spelt out in full. Crafted entirely in precious metal.',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    seed: 11,
    name: 'Explorer',
    collection: 'Rolex',
    price: 1550,
    stock: 8,
    caseSize: '36mm Oystersteel',
    movement: 'Perpetual, mechanical, self-winding',
    water: '100m',
    strap: 'Oyster, flat three-piece links',
    description: 'Inspired by the first successful ascent of Mount Everest. Highly legible black dial with large luminescent hour markers.',
    image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 12,
    seed: 12,
    name: 'Land-Dweller 42',
    collection: 'Rolex',
    price: 1750,
    stock: 4,
    caseSize: '42mm Oystersteel',
    movement: 'Perpetual, mechanical, self-winding',
    water: '100m',
    strap: 'Oyster, flat three-piece links',
    description: 'Designed for land exploration and outdoor adventure. Features a 42mm Oystersteel case, bidirectional rotatable bezel, and high-legibility luminous dial.',
    image: 'http://localhost:3000/images/rolex_land_dweller.jpg',
    images: ['http://localhost:3000/images/rolex_land_dweller.jpg']
  },
  {
    id: 7,
    seed: 3,
    name: 'Royal Pop OTTO ROSSO',
    collection: 'Limited Edition',
    price: 1450,
    stock: 3,
    caseSize: '40mm Bioceramic (Pink + Cherry Red)',
    movement: 'SISTEM51 Mechanical Hand-Wind',
    water: '30m',
    strap: 'Pink Calfskin Leather with Red Stitching',
    description: 'Audemars Piguet x Swatch Royal Pop OTTO ROSSO. A remarkable fusion of luxury watchmaking and bold pop-art design.',
    image: 'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.02 AM.jpeg',
    images: [
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.02 AM.jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.02 AM (1).jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.02 AM (2).jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.03 AM.jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.03 AM (1).jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.04 AM.jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.05 AM.jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.49 AM.jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.49 AM (1).jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.08.49 AM (2).jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.11.28 AM.jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.11.29 AM.jpeg',
      'http://localhost:3000/images/WhatsApp Image 2026-08-03 at 10.11.29 AM (1).jpeg'
    ]
  },
  {
    id: 8,
    seed: 8,
    name: 'MINI FOCUS Stainless Chronograph',
    collection: 'MINI FOCUS',
    price: 1200,
    stock: 25,
    caseSize: '42mm Stainless Steel',
    movement: 'Quartz Chronograph',
    water: '3 ATM Water Resistant',
    strap: 'Stainless Steel Bracelet',
    description: 'ساعة MINI FOCUS Original 💯 الأصلية من الموزع المعتمد. هيكل وسير ستانلس ستيل فاخر مقاوم للماء والصدأ مع ماكينة كوارتز كرونوغراف دقيقة. تأتي بالسيريال نمبر، الشنطة، البوكس، والكتالوج الأصلي مع ضمان لمدة 12 شهر ضد عيوب الصناعة.',
    image: 'http://localhost:3000/images/mini_focus.jpg',
    images: ['http://localhost:3000/images/mini_focus.jpg']
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/api';
  private platformId = inject(PLATFORM_ID);
  
  private productsSignal = signal<Product[]>([]);
  private ordersSignal = signal<Order[]>([]);

  constructor(private http: HttpClient) {
    this.initProducts();
    this.initOrders();
  }

  get products() {
    return this.productsSignal;
  }

  get orders() {
    return this.ordersSignal;
  }

  private initProducts() {
    // 1. First load from localStorage or default seed
    if (isPlatformBrowser(this.platformId)) {
      const cached = localStorage.getItem('alpin_products');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            this.productsSignal.set(parsed);
          } else {
            this.productsSignal.set(FALLBACK_PRODUCTS);
          }
        } catch (e) {
          this.productsSignal.set(FALLBACK_PRODUCTS);
        }
      } else {
        this.productsSignal.set(FALLBACK_PRODUCTS);
      }
    } else {
      this.productsSignal.set(FALLBACK_PRODUCTS);
    }

    // 2. Fetch fresh products from backend API
    this.loadProducts();
  }

  private initOrders() {
    if (isPlatformBrowser(this.platformId)) {
      const cached = localStorage.getItem('alpin_orders');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) {
            this.ordersSignal.set(parsed);
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
    this.loadOrders();
  }

  loadProducts() {
    this.http.get<Product[]>(`${this.apiUrl}/products`).subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.productsSignal.set(data);
          this.saveProductsToStorage(data);
        }
      },
      error: (err) => {
        console.warn('Backend API unreachable, using cached/fallback products', err);
      }
    });
  }

  loadOrders() {
    let token = '';
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('alpin_token') || '';
    }
    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });

    this.http.get<Order[]>(`${this.apiUrl}/orders`, { headers }).subscribe({
      next: (data) => {
        if (data) {
          this.ordersSignal.set(data);
          this.saveOrdersToStorage(data);
        }
      },
      error: (err) => {
        console.warn('Backend API unreachable for orders', err);
      }
    });
  }

  getProductById(id: number | string) {
    const existing = this.productsSignal().find(p => String(p.id) === String(id));
    if (existing) return existing;
    return null;
  }

  fetchProductById(id: number | string) {
    const existing = this.getProductById(id);
    if (existing) return of(existing);
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  addProduct(product: Partial<Product>) {
    this.http.post<Product>(`${this.apiUrl}/products`, product).subscribe({
      next: (newProduct) => {
        this.productsSignal.update(ps => [newProduct, ...ps]);
        this.saveProductsToStorage(this.productsSignal());
      },
      error: (err) => {
        console.error('Failed to add product on server', err);
        const fallbackId = Date.now();
        const localProd = { ...product, id: fallbackId, seed: Math.floor(Math.random()*12)+1 } as Product;
        this.productsSignal.update(ps => [localProd, ...ps]);
        this.saveProductsToStorage(this.productsSignal());
      }
    });
  }

  updateProduct(updatedProduct: Product) {
    this.http.put(`${this.apiUrl}/products/${updatedProduct.id}`, updatedProduct).subscribe({
      next: () => {
        this.productsSignal.update(ps => ps.map(p => p.id === updatedProduct.id ? updatedProduct : p));
        this.saveProductsToStorage(this.productsSignal());
      },
      error: (err) => {
        console.error('Failed to update product on server', err);
        this.productsSignal.update(ps => ps.map(p => p.id === updatedProduct.id ? updatedProduct : p));
        this.saveProductsToStorage(this.productsSignal());
      }
    });
  }

  deleteProduct(id: number | string) {
    this.http.delete(`${this.apiUrl}/products/${id}`).subscribe({
      next: () => {
        this.productsSignal.update(ps => ps.filter(p => p.id !== id));
        this.saveProductsToStorage(this.productsSignal());
      },
      error: (err) => {
        console.error('Failed to delete product on server', err);
        this.productsSignal.update(ps => ps.filter(p => p.id !== id));
        this.saveProductsToStorage(this.productsSignal());
      }
    });
  }

  addOrder(order: Order) {
    this.ordersSignal.update(os => [order, ...os]);
    this.saveOrdersToStorage(this.ordersSignal());

    // Deduct stock locally
    this.productsSignal.update(ps => ps.map(p => {
      const orderItem = order.items.find(i => i.id === p.id);
      return orderItem ? { ...p, stock: Math.max(0, p.stock - orderItem.qty) } : p;
    }));
    this.saveProductsToStorage(this.productsSignal());

    this.http.post(`${this.apiUrl}/orders`, order).subscribe({
      next: () => console.log('Order synced with backend server'),
      error: (err) => console.warn('Order saved locally, server offline', err)
    });
  }

  updateOrderStatus(orderId: string, status: string) {
    this.ordersSignal.update(os => os.map(o => o.id === orderId ? { ...o, status } : o));
    this.saveOrdersToStorage(this.ordersSignal());

    let token = '';
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('alpin_token') || '';
    }
    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });

    this.http.put(`${this.apiUrl}/orders/${orderId}/status`, { status }, { headers }).subscribe({
      next: () => console.log(`Order ${orderId} status updated to ${status}`),
      error: (err) => console.warn('Status updated locally, server error', err)
    });
  }

  private saveProductsToStorage(products: Product[]) {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('alpin_products', JSON.stringify(products));
      } catch (e) {
        console.error(e);
      }
    }
  }

  private saveOrdersToStorage(orders: Order[]) {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('alpin_orders', JSON.stringify(orders));
      } catch (e) {
        console.error(e);
      }
    }
  }
}
