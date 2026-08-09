import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { WatchFaceComponent } from '../../shared/components/watch-face/watch-face.component';
import { LucideAngularModule, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule, WatchFaceComponent],
  styles: [`
    .wishlist-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 6vw 80px;
      animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--hair);
    }
    .page-title {
      font-family: 'Big Shoulders Display', sans-serif;
      font-size: 36px;
      font-weight: 700;
      letter-spacing: 0.04em;
      margin: 0;
    }

    .wishlist-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 28px;
    }

    .card-wrap {
      border: 1px solid var(--hair);
      background: var(--paper);
      display: flex;
      flex-direction: column;
      position: relative;
      transition: border-color 0.2s ease, transform 0.2s ease;
    }
    .card-wrap:hover {
      border-color: var(--ink);
      transform: translateY(-4px);
    }

    .img-box {
      aspect-ratio: 1;
      background: #f5f5f5;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid var(--hair);
      position: relative;
    }
    .watch-img {
      width: 100%; height: 100%; object-fit: cover;
    }

    .btn-heart-remove {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 36px;
      height: 36px;
      background: rgba(255,255,255,0.9);
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #dc2626;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.15s ease;
    }
    .btn-heart-remove:hover { transform: scale(1.1); }

    .card-details {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      flex: 1;
    }
    .coll-tag {
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--graphite);
      font-weight: 700;
    }
    .prod-name {
      font-family: 'Playfair Display', serif;
      font-size: 20px;
      font-weight: 700;
      color: var(--ink);
      text-decoration: none;
    }
    .prod-price {
      font-family: 'JetBrains Mono', monospace;
      font-size: 16px;
      font-weight: 700;
      color: var(--ink);
      margin-top: auto;
    }

    .btn-move-bag {
      height: 44px;
      background: var(--ink);
      color: var(--paper);
      border: 1px solid var(--ink);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .btn-move-bag:hover {
      background: var(--paper);
      color: var(--ink);
    }

    .empty-box {
      text-align: center;
      padding: 80px 20px;
      border: 1px dashed var(--hair);
    }
  `],
  template: `
    <div class="wishlist-container">
      <div class="page-header">
        <h1 class="page-title">SAVED TIMEPIECES</h1>
        <span style="font-size: 13px; color: var(--graphite);">{{ favoriteProducts().length }} saved</span>
      </div>

      <div *ngIf="favoriteProducts().length > 0; else emptyWishlist" class="wishlist-grid">
        <div *ngFor="let p of favoriteProducts()" class="card-wrap">
          <div class="img-box">
            <img *ngIf="p.image" [src]="p.image" [alt]="p.name" class="watch-img">
            <app-watch-face *ngIf="!p.image" [size]="140" [seed]="p.seed"></app-watch-face>
            
            <button class="btn-heart-remove" (click)="wishlist.toggleWishlist(p.id)" title="Remove from Wishlist">
              <lucide-icon [img]="HeartIcon" [size]="18" style="fill: #dc2626;"></lucide-icon>
            </button>
          </div>

          <div class="card-details">
            <span class="coll-tag">{{ p.collection }}</span>
            <a [routerLink]="['/product', p.id]" class="prod-name">{{ p.name }}</a>
            <div class="prod-price">{{ p.price | number:'1.0-0' }} ج.م</div>

            <button class="btn-move-bag" (click)="moveToBag(p)">
              <lucide-icon [img]="BagIcon" [size]="14"></lucide-icon> Move to Bag
            </button>
          </div>
        </div>
      </div>

      <ng-template #emptyWishlist>
        <div class="empty-box">
          <lucide-icon [img]="HeartIcon" [size]="48" style="color: var(--graphite); margin-bottom: 16px;"></lucide-icon>
          <h2 style="font-family: 'Playfair Display', serif; font-size: 26px; margin: 0 0 8px;">Your Wishlist is Empty</h2>
          <p style="color: var(--graphite); font-size: 14px; margin-bottom: 28px;">Save your favorite luxury watches to easily find or purchase them later.</p>
          <a routerLink="/" class="alpine-btn-outline" style="text-decoration: none; padding: 12px 28px; display: inline-flex; align-items: center; gap: 8px;">
            Explore Collection <lucide-icon [img]="ArrowRightIcon" [size]="14"></lucide-icon>
          </a>
        </div>
      </ng-template>
    </div>
  `
})
export class WishlistComponent {
  readonly HeartIcon = Heart;
  readonly BagIcon = ShoppingBag;
  readonly TrashIcon = Trash2;
  readonly ArrowRightIcon = ArrowRight;

  constructor(
    public productService: ProductService,
    public wishlist: WishlistService,
    private cart: CartService,
    private toast: ToastService
  ) {}

  favoriteProducts = computed(() => {
    const ids = this.wishlist.wishlistIds();
    return this.productService.products().filter(p => ids.some(id => String(id) === String(p.id)));
  });

  moveToBag(p: any) {
    this.cart.addToCart(p, 1);
    this.toast.show(`Added ${p.name} to bag`);
  }
}
