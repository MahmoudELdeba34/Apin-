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
      border: 1px dashed var(--silver);
      background: rgba(11,11,12,0.02);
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
  `],
  template: `
    <div>
      <section style="
        background: var(--ink); color: var(--paper); padding: 100px 6vw;
        display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 40px;
      ">
        <div style="max-width: 500px;">
          <div style="font-size: 12px; letter-spacing: 0.3em; color: var(--silver); margin-bottom: 18px; font-weight: 600;">CRAFTING EXCELLENCE</div>
          <h1 style="
            font-family: 'Playfair Display', 'Times New Roman', serif; font-weight: 700; font-size: clamp(48px, 7vw, 84px);
            line-height: 1.1; margin: 0; text-transform: uppercase; letter-spacing: -0.02em;
          ">TIME,<br />ELEVATED.</h1>
          <p style="margin-top: 24px; opacity: 0.9; line-height: 1.7; font-size: 16px; font-weight: 300;">
            Discover our curated luxury brands: Rolex, MINI FOCUS, and Limited Editions.
          </p>
          <button class="alpin-btn-outline" style="margin-top: 32px; background: var(--paper); color: var(--ink); border: none; font-weight: 600; padding: 12px 28px; cursor: pointer; transition: opacity 0.2s ease;"
            onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"
            (click)="scrollToCollection()">
            Explore Collection <lucide-icon [img]="ChevronRightIcon" [size]="15" style="vertical-align: -3px; margin-left: 6px;"></lucide-icon>
          </button>
        </div>
        <app-watch-face [size]="280" [live]="true" [dark]="true"></app-watch-face>
      </section>

      <section id="collection" style="padding: 64px 6vw;">
        <!-- HEADER & PILLS -->
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
          <h2 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 30px; font-weight: 700; letter-spacing: 0.03em; margin: 0;">THE COLLECTION</h2>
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
                     placeholder="Search models, Rolex, Daytona..." 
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

          <!-- SUB-MODEL TYPE PILLS (Shows specific models e.g. Daytona, Submariner, Land-Dweller, etc) -->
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
        <div *ngIf="filteredProducts().length > 0; else noMatches" class="alpin-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 28px;">
          <div *ngFor="let p of filteredProducts()" 
               [routerLink]="['/product', p.id]"
               class="alpin-card" 
               style="padding: 0; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--hair); background: var(--paper); transition: border-color 0.3s ease, transform 0.2s ease; cursor: pointer; position: relative;"
               onmouseover="this.style.borderColor='var(--ink)'; this.style.transform='translateY(-4px)'" 
               onmouseout="this.style.borderColor='var(--hair)'; this.style.transform='translateY(0)'">
            
            <!-- HEART WISHLIST BUTTON -->
            <button class="card-heart-btn" (click)="toggleWishlist($event, p)" [title]="wishlist.isInWishlist(p.id) ? 'Remove from Wishlist' : 'Add to Wishlist'">
              <lucide-icon [img]="HeartIcon" [size]="16" [style.fill]="wishlist.isInWishlist(p.id) ? '#dc2626' : 'none'" [style.color]="wishlist.isInWishlist(p.id) ? '#dc2626' : 'var(--ink)'"></lucide-icon>
            </button>

            <div style="width: 100%; aspect-ratio: 1; overflow: hidden; background: #f5f5f5; display: flex; justify-content: center; align-items: center; border-bottom: 1px solid var(--hair); position: relative;">
              <img *ngIf="p.image" [src]="p.image" [alt]="p.name" style="width: 100%; height: 100%; object-fit: cover; filter: grayscale(100%); transition: filter 0.5s ease;" onmouseover="this.style.filter='grayscale(0%)'" onmouseout="this.style.filter='grayscale(100%)'">
              <app-watch-face *ngIf="!p.image" [size]="128" [seed]="p.seed"></app-watch-face>
              
              <div style="position: absolute; bottom: 12px; right: 12px; background: var(--ink); color: var(--paper); font-size: 10px; font-weight: 700; letter-spacing: 0.1em; padding: 4px 10px; text-transform: uppercase;">
                View Details
              </div>
            </div>
            
            <div style="padding: 24px; display: flex; flex-direction: column; gap: 10px; flex: 1;">
              <div>
                <div style="font-size: 11px; letter-spacing: 0.12em; color: var(--graphite); text-transform: uppercase; font-weight: 700;">
                  {{ p.brand || (p.collection === 'Rolex' ? 'Rolex' : p.collection) }} • {{ p.collection }}
                </div>
                <div style="font-family: 'Playfair Display', 'Times New Roman', serif; font-weight: 700; font-size: 24px; margin-top: 6px; color: var(--ink);">{{ p.name }}</div>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 16px; border-top: 1px solid var(--hair);">
                <span style="font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 600; color: var(--ink);">{{ p.price | number:'1.0-0' }} ج.م</span>
                <span [style.color]="p.stock > 0 ? 'var(--ink)' : 'var(--graphite)'" style="font-size: 12px; font-weight: 500;">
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
