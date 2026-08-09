import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { WatchFaceComponent } from '../../shared/components/watch-face/watch-face.component';
import { LucideAngularModule, ChevronRight, Search, Heart, ShieldCheck } from 'lucide-angular';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, WatchFaceComponent, LucideAngularModule],
  styles: [`
    .filter-bar {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--hair);
    }
    .filter-top-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .search-box {
      display: flex;
      align-items: center;
      border: 1px solid var(--hair);
      padding: 0 14px;
      height: 42px;
      background: var(--paper);
      width: min(340px, 100%);
      transition: border-color 0.2s;
    }
    .search-box:focus-within { border-color: var(--ink); }
    .search-input {
      border: none;
      background: none;
      outline: none;
      width: 100%;
      font-size: 13px;
      margin-left: 8px;
      color: var(--ink);
    }
    .category-pills {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .cat-label {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--graphite);
      margin-right: 4px;
    }
    .cat-pill {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 8px 16px;
      border: 1px solid var(--hair);
      background: var(--paper);
      color: var(--ink);
      cursor: pointer;
      transition: all 0.2s ease;
      border-radius: 2px;
    }
    .cat-pill.active {
      background: var(--ink);
      color: var(--paper);
      border-color: var(--ink);
    }
    .sub-model-pill {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 6px 12px;
      border: 1px dashed var(--hair);
      background: var(--surface-2);
      color: var(--ink);
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .sub-model-pill.active {
      background: var(--ink);
      color: var(--paper);
      border-style: solid;
      border-color: var(--ink);
    }
    .sort-select {
      height: 42px;
      padding: 0 12px;
      border: 1px solid var(--hair);
      background: var(--paper);
      color: var(--ink);
      font-size: 12px;
      outline: none;
      cursor: pointer;
    }
    .card-heart-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 34px;
      height: 34px;
      background: rgba(255,255,255,0.85);
      backdrop-filter: blur(4px);
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 5;
      transition: transform 0.15s ease, background 0.15s ease;
    }
    .card-heart-btn:hover {
      transform: scale(1.1);
      background: #fff;
    }

    .hero-watch-container {
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 5;
    }
    .hero-watch-container .mobile-watch {
      display: none !important;
    }

    .alpine-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 28px;
    }

    @media (max-width: 768px) {
      .filter-top-row {
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
      }
      .search-box {
        width: 100% !important;
      }
      .sort-select {
        width: 100% !important;
      }
      .category-pills {
        flex-wrap: nowrap !important;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        padding-bottom: 6px;
        width: 100%;
      }
      .category-pills::-webkit-scrollbar {
        display: none;
      }
      .cat-label {
        display: none !important;
      }
      .cat-pill, .sub-model-pill {
        flex-shrink: 0;
      }
      .card-heart-btn {
        background: rgba(0,0,0,0.5);
        color: #fff;
      }
      .alpine-card img {
        filter: none !important;
      }
      .alpine-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 12px !important;
      }
      .hero-watch-container {
        position: absolute !important;
        top: 25px;
        right: 6vw;
      }
      .hero-watch-container .desktop-watch {
        display: none !important;
      }
      .hero-watch-container .mobile-watch {
        display: block !important;
      }
    }
  `],
  template: `
    <div>
      <section style="
        background: #0B0B0C; color: #FAFAF8; padding: 70px 6vw;
        display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 30px;
        position: relative;
      ">
        <div style="max-width: 500px; z-index: 2;">
          <div style="font-size: 11px; letter-spacing: 0.25em; color: #D9D8D2; margin-bottom: 14px; font-weight: 600;">CRAFTING EXCELLENCE</div>
          <h1 style="
            font-family: 'Playfair Display', 'Times New Roman', serif; font-weight: 700; font-size: clamp(38px, 6.5vw, 76px);
            line-height: 1.15; margin: 0; text-transform: uppercase; letter-spacing: -0.02em;
          ">TIME,<br />ELEVATED.</h1>
          <p class="hero-desc" style="margin-top: 20px; opacity: 0.85; line-height: 1.6; font-size: 15px; font-weight: 300;">
            Discover our curated luxury brands: Rolex, MINI FOCUS, and Limited Editions.
          </p>
          <button class="alpine-btn-outline" style="margin-top: 28px; background: #FAFAF8; color: #0B0B0C; border: none; font-weight: 600; padding: 11px 24px; cursor: pointer; transition: opacity 0.2s ease;"
            onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"
            (click)="scrollToCollection()">
            Explore Collection <lucide-icon [img]="ChevronRightIcon" [size]="15" style="vertical-align: -3px; margin-left: 6px;"></lucide-icon>
          </button>
        </div>
        <div class="hero-watch-container">
          <app-watch-face [size]="240" [live]="true" [dark]="true" class="desktop-watch"></app-watch-face>
          <app-watch-face [size]="110" [live]="true" [dark]="true" class="mobile-watch"></app-watch-face>
        </div>
      </section>

      <section id="collection" style="padding: 48px 6vw 80px;">
        <!-- HEADER & PILLS -->
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
          <h2 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 26px; font-weight: 700; letter-spacing: 0.03em; margin: 0;">THE COLLECTION</h2>
          <span style="font-size: 12px; color: var(--graphite); letter-spacing: 0.04em;">{{ filteredProducts().length }} of {{ products().length }} pieces</span>
        </div>

        <!-- SEARCH & DUAL FILTER BAR -->
        <div class="filter-bar">
          <div class="filter-top-row">
            <div class="search-box">
              <lucide-icon [img]="SearchIcon" [size]="16" style="color: var(--graphite);"></lucide-icon>
              <input type="text" 
                     [ngModel]="searchQuery()" 
                     (ngModelChange)="searchQuery.set($event)" 
                     placeholder="Search models, Rolex..." 
                     class="search-input">
            </div>

            <!-- BRAND PILLS -->
            <div class="category-pills">
              <span class="cat-label">BRANDS:</span>
              <button *ngFor="let b of brands()" 
                      class="cat-pill" 
                      [class.active]="selectedBrand() === b"
                      (click)="selectBrand(b)">
                {{ b }}
              </button>
            </div>

            <select [ngModel]="sortBy()" (ngModelChange)="sortBy.set($event)" class="sort-select">
              <option value="default">Sort by: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <!-- SUB-MODEL TYPE PILLS -->
          <div *ngIf="availableModels().length > 1" class="category-pills" style="padding-top: 12px; border-top: 1px dashed var(--hair);">
            <span class="cat-label" style="color: var(--ink); font-weight: 800;">{{ selectedBrand() === 'All' ? 'POPULAR MODELS:' : selectedBrand() + ' MODELS:' }}</span>
            <button *ngFor="let m of availableModels()" 
                    class="sub-model-pill" 
                    [class.active]="selectedModel() === m"
                    (click)="selectedModel.set(m)">
              {{ m }}
            </button>
          </div>
        </div>

        <!-- PRODUCT GRID -->
        <div *ngIf="filteredProducts().length > 0; else noMatches" class="alpine-grid">
          <div *ngFor="let p of filteredProducts()" 
               [routerLink]="['/product', p.id]"
               class="alpine-card" 
               style="padding: 0; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--hair); background: var(--surface); transition: border-color 0.3s ease, transform 0.2s ease; cursor: pointer; position: relative;"
               onmouseover="this.style.borderColor='var(--ink)'; this.style.transform='translateY(-4px)'" 
               onmouseout="this.style.borderColor='var(--hair)'; this.style.transform='translateY(0)'">
            
            <!-- HEART WISHLIST BUTTON -->
            <button class="card-heart-btn" (click)="toggleWishlist($event, p)" [title]="wishlist.isInWishlist(p.id) ? 'Remove from Wishlist' : 'Add to Wishlist'">
              <lucide-icon [img]="HeartIcon" [size]="16" [style.fill]="wishlist.isInWishlist(p.id) ? '#dc2626' : 'none'" [style.color]="wishlist.isInWishlist(p.id) ? '#dc2626' : 'var(--ink)'"></lucide-icon>
            </button>

            <div style="width: 100%; aspect-ratio: 1; overflow: hidden; background: var(--surface-2); display: flex; justify-content: center; align-items: center; border-bottom: 1px solid var(--hair); position: relative;">
              <img *ngIf="p.image" [src]="p.image" [alt]="p.name" style="width: 100%; height: 100%; object-fit: cover; filter: grayscale(100%); transition: filter 0.5s ease;" onmouseover="this.style.filter='grayscale(0%)'" onmouseout="this.style.filter='grayscale(100%)'">
              <app-watch-face *ngIf="!p.image" [size]="128" [seed]="p.seed"></app-watch-face>
              
              <div style="position: absolute; bottom: 12px; right: 12px; background: var(--ink); color: var(--paper); font-size: 10px; font-weight: 700; letter-spacing: 0.1em; padding: 4px 10px; text-transform: uppercase;">
                View Details
              </div>
            </div>
            
            <div style="padding: 16px; display: flex; flex-direction: column; gap: 8px; flex: 1;">
              <div>
                <div style="font-size: 10px; letter-spacing: 0.12em; color: var(--graphite); text-transform: uppercase; font-weight: 700;">
                  {{ p.brand || (p.collection === 'Rolex' ? 'Rolex' : p.collection) }} • {{ p.collection }}
                </div>
                <div style="font-family: 'Playfair Display', 'Times New Roman', serif; font-weight: 700; font-size: 18px; margin-top: 4px; color: var(--ink); line-height: 1.25;">{{ p.name }}</div>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 12px; border-top: 1px solid var(--hair);">
                <span style="font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 600; color: var(--ink);">{{ p.price | number:'1.0-0' }} EGP</span>
                <span [style.color]="p.stock > 0 ? 'var(--ink)' : 'var(--graphite)'" style="font-size: 11px; font-weight: 500;">
                  {{ p.stock > 0 ? p.stock + ' Available' : 'Sold Out' }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <ng-template #noMatches>
          <div style="text-align: center; padding: 60px 20px; border: 1px dashed var(--hair);">
            <h3 style="font-family: 'Playfair Display', serif; font-size: 24px; margin-bottom: 8px;">No Timepieces Found</h3>
            <p style="color: var(--graphite); font-size: 14px;">No watches match your search criteria. Try adjusting your search query or brand filter.</p>
          </div>
        </ng-template>
      </section>
    </div>
  `
})
export class StoreComponent {
  searchQuery = signal<string>('');
  selectedBrand = signal<string>('All');
  selectedModel = signal<string>('All');
  sortBy = signal<string>('default');

  readonly ChevronRightIcon = ChevronRight;
  readonly SearchIcon = Search;
  readonly HeartIcon = Heart;

  constructor(
    public productService: ProductService, 
    public wishlist: WishlistService,
    public auth: AuthService,
    private toast: ToastService
  ) {}

  get products() {
    return this.productService.products;
  }

  brands = computed(() => {
    const set = new Set<string>();
    set.add('All');
    set.add('Rolex');
    this.products().forEach(p => {
      const b = p.brand || (p.collection === 'Rolex' ? 'Rolex' : p.collection);
      if (b) set.add(b);
    });
    return Array.from(set);
  });

  availableModels = computed(() => {
    const currentBrand = this.selectedBrand();
    const set = new Set<string>();
    set.add('All');

    this.products().forEach(p => {
      const b = p.brand || (p.collection === 'Rolex' ? 'Rolex' : p.collection);
      if (currentBrand === 'All' || b.toLowerCase() === currentBrand.toLowerCase()) {
        if (p.collection && p.collection !== b) {
          set.add(p.collection);
        }
      }
    });
    return Array.from(set);
  });

  selectBrand(brandName: string) {
    this.selectedBrand.set(brandName);
    this.selectedModel.set('All');
  }

  filteredProducts = computed(() => {
    let list = [...this.products()];
    const q = this.searchQuery().trim().toLowerCase();
    const brand = this.selectedBrand();
    const model = this.selectedModel();
    const sort = this.sortBy();

    if (q) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        p.collection.toLowerCase().includes(q) || 
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.movement && p.movement.toLowerCase().includes(q)) ||
        (p.caseSize && p.caseSize.toLowerCase().includes(q))
      );
    }

    if (brand !== 'All') {
      list = list.filter(p => {
        const b = p.brand || (p.collection === 'Rolex' ? 'Rolex' : p.collection);
        return b.toLowerCase() === brand.toLowerCase();
      });
    }

    if (model !== 'All') {
      list = list.filter(p => p.collection.toLowerCase() === model.toLowerCase());
    }

    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  });

  toggleWishlist(event: Event, product: any) {
    event.stopPropagation();
    const added = this.wishlist.toggleWishlist(product.id);
    if (added) {
      this.toast.show(`Saved ${product.name} to Wishlist ❤️`);
    } else {
      this.toast.show(`Removed ${product.name} from Wishlist`);
    }
  }

  scrollToCollection() {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  }
}
