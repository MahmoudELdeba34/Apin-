import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { AuthService } from '../../core/services/auth.service';
import { WatchFaceComponent } from '../../shared/components/watch-face/watch-face.component';
import { LucideAngularModule, Trash2, Plus, Minus, ArrowRight, ArrowLeft, ShoppingBag, Tag, Check } from 'lucide-angular';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule, WatchFaceComponent],
  styles: [`
    .cart-container {
      max-width: 1100px;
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
    .item-count {
      font-size: 13px;
      color: var(--graphite);
      font-weight: 500;
    }

    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 360px;
      gap: 48px;
      align-items: start;
    }

    /* Line items list */
    .items-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .cart-item {
      display: flex;
      gap: 20px;
      padding: 20px;
      border: 1px solid var(--hair);
      background: var(--paper);
      align-items: center;
    }
    .item-img-box {
      width: 100px;
      height: 100px;
      background: var(--surface-2);
      border: 1px solid var(--hair);
      flex-shrink: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .item-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .item-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .item-coll {
      font-size: 10px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--graphite);
      font-weight: 700;
    }
    .item-name {
      font-family: 'Playfair Display', serif;
      font-size: 18px;
      font-weight: 700;
      color: var(--ink);
      text-decoration: none;
    }
    .item-name:hover { text-decoration: underline; }
    .item-price {
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      font-weight: 600;
      color: var(--graphite);
    }
    .item-controls {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .qty-ctrl {
      display: flex;
      align-items: center;
      border: 1px solid var(--hair);
    }
    .qty-btn {
      width: 32px;
      height: 36px;
      background: none;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--ink);
    }
    .qty-btn:hover { background: var(--hair); }
    .qty-num {
      width: 32px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      border-left: 1px solid var(--hair);
      border-right: 1px solid var(--hair);
    }
    .line-total {
      font-family: 'JetBrains Mono', monospace;
      font-size: 16px;
      font-weight: 700;
      color: var(--ink);
      min-width: 100px;
      text-align: right;
    }
    .btn-remove {
      background: none;
      border: none;
      color: var(--graphite);
      cursor: pointer;
      padding: 6px;
      transition: color 0.15s;
    }
    .btn-remove:hover { color: #991b1b; }

    /* Summary Card */
    .summary-card {
      background: var(--paper);
      border: 1px solid var(--hair);
      padding: 28px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      position: sticky;
      top: 100px;
    }
    .summary-title {
      font-family: 'Big Shoulders Display', sans-serif;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.04em;
      margin: 0;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--hair);
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      color: var(--graphite);
    }
    .discount-row {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      color: #166534;
      font-weight: 600;
      background: #f0fdf4;
      padding: 8px 12px;
      border-radius: 4px;
      border: 1px solid #bbf7d0;
    }

    /* Promo input */
    .promo-box {
      display: flex;
      gap: 8px;
      margin-top: 4px;
    }
    .promo-input {
      flex: 1;
      height: 38px;
      padding: 0 12px;
      border: 1px solid var(--hair);
      font-size: 12px;
      font-family: 'JetBrains Mono', monospace;
      text-transform: uppercase;
    }
    .promo-btn {
      height: 38px;
      padding: 0 14px;
      background: var(--ink);
      color: var(--paper);
      border: none;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      text-transform: uppercase;
    }

    .summary-total {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding-top: 16px;
      border-top: 1px solid var(--hair);
      font-weight: 700;
      color: var(--ink);
    }
    .total-price {
      font-family: 'JetBrains Mono', monospace;
      font-size: 22px;
    }
    .btn-checkout {
      width: 100%;
      height: 48px;
      background: var(--ink);
      color: var(--paper);
      border: 1px solid var(--ink);
      font-weight: 700;
      font-size: 12px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .btn-checkout:hover {
      background: var(--paper);
      color: var(--ink);
    }
    .btn-continue {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 12px;
      color: var(--graphite);
      text-decoration: none;
      margin-top: 8px;
      font-weight: 600;
    }
    .btn-continue:hover { color: var(--ink); }

    /* Empty State */
    .empty-state {
      text-align: center;
      padding: 80px 20px;
      border: 1px dashed var(--hair);
    }
    .empty-title {
      font-family: 'Playfair Display', serif;
      font-size: 28px;
      margin-top: 16px;
      margin-bottom: 8px;
    }
    .empty-sub {
      color: var(--graphite);
      margin-bottom: 32px;
      font-size: 14px;
    }

    @media (max-width: 850px) {
      .cart-layout {
        grid-template-columns: 1fr;
        gap: 32px;
      }
    }
    @media (max-width: 768px) {
      .cart-item {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 16px;
        padding: 16px;
        background: var(--surface) !important;
      }
      .item-img-box {
        width: 80px;
        height: 80px;
      }
      .item-details {
        flex: 1;
        min-width: 140px;
      }
      .item-controls {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 12px;
        border-top: 1px solid var(--hair);
        margin-top: 4px;
      }
      .discount-row {
        background: rgba(34, 197, 94, 0.15) !important;
        border-color: rgba(34, 197, 94, 0.25) !important;
        color: #4ade80 !important;
      }
      .summary-card {
        position: static !important;
        padding: 20px;
      }
    }
  `],
  template: `
    <div class="cart-container">
      <div class="page-header">
        <h1 class="page-title">YOUR SHOPPING BAG</h1>
        <span class="item-count">{{ cart.cartCount() }} item(s)</span>
      </div>

      <div *ngIf="cart.cart().length > 0; else emptyCart" class="cart-layout">
        <!-- LIST -->
        <div class="items-list">
          <div *ngFor="let item of cart.cart()" class="cart-item">
            <div class="item-img-box">
              <img *ngIf="item.image" [src]="item.image" [alt]="item.name" class="item-img">
              <app-watch-face *ngIf="!item.image" [size]="80" [seed]="item.seed"></app-watch-face>
            </div>

            <div class="item-details">
              <span class="item-coll">{{ item.collection }}</span>
              <a [routerLink]="['/product', item.id]" class="item-name">{{ item.name }}</a>
              <span class="item-price">{{ item.price | number:'1.0-0' }} ج.م each</span>
            </div>

            <div class="item-controls">
              <div class="qty-ctrl">
                <button class="qty-btn" (click)="cart.updateQty(item.id, item.qty - 1)">
                  <lucide-icon [img]="MinusIcon" [size]="12"></lucide-icon>
                </button>
                <div class="qty-num">{{ item.qty }}</div>
                <button class="qty-btn" (click)="cart.updateQty(item.id, item.qty + 1)">
                  <lucide-icon [img]="PlusIcon" [size]="12"></lucide-icon>
                </button>
              </div>

              <div class="line-total">
                {{ (item.price * item.qty) | number:'1.0-0' }} ج.م
              </div>

              <button class="btn-remove" (click)="cart.removeFromCart(item.id)" title="Remove item">
                <lucide-icon [img]="TrashIcon" [size]="16"></lucide-icon>
              </button>
            </div>
          </div>
        </div>

        <!-- SUMMARY -->
        <div class="summary-card">
          <h2 class="summary-title">ORDER SUMMARY</h2>

          <div class="summary-row">
            <span>Subtotal</span>
            <span style="font-family: 'JetBrains Mono', monospace;">{{ cart.subtotal() | number:'1.0-0' }} ج.م</span>
          </div>

          <!-- PROMO DISCOUNT DISPLAY -->
          <div *ngIf="cart.discountAmount() > 0" class="discount-row">
            <span>🎁 Welcome Discount ({{ cart.discountPercentage() }}%)</span>
            <span style="font-family: 'JetBrains Mono', monospace;">-{{ cart.discountAmount() | number:'1.0-0' }} ج.م</span>
          </div>

          <!-- PROMO CODE INPUT -->
          <div>
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--graphite); margin-bottom: 6px;">Promo Code</div>
            <div class="promo-box" *ngIf="auth.user(); else guestPromo">
              <input type="text" [(ngModel)]="inputPromo" placeholder="ALPINE20" class="promo-input">
              <button (click)="applyPromoCode()" class="promo-btn">Apply</button>
            </div>
            <ng-template #guestPromo>
              <div style="font-size: 12px; color: var(--graphite); background: var(--hair); padding: 10px; border-radius: 4px;">
                <a routerLink="/login" style="color: var(--ink); font-weight: 600;">Sign in</a> to apply your 20% discount code!
              </div>
            </ng-template>
          </div>

          <div class="summary-row">
            <span>Insured Shipping</span>
            <span style="color: #166534; font-weight: 600;">FREE</span>
          </div>

          <div class="summary-total">
            <span>Estimated Total</span>
            <span class="total-price">{{ cart.finalTotal() | number:'1.0-0' }} ج.م</span>
          </div>

          <a routerLink="/checkout" class="btn-checkout">
            Proceed to Checkout <lucide-icon [img]="ArrowRightIcon" [size]="14"></lucide-icon>
          </a>

          <a routerLink="/" class="btn-continue">
            <lucide-icon [img]="ArrowLeftIcon" [size]="12"></lucide-icon> Continue Shopping
          </a>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="empty-state">
          <lucide-icon [img]="BagIcon" [size]="48" style="color: var(--graphite);"></lucide-icon>
          <h2 class="empty-title">Your shopping bag is empty</h2>
          <p class="empty-sub">Explore our curated collection of luxury timepieces and add your favorite watch.</p>
          <a routerLink="/" class="btn-checkout" style="display: inline-flex; width: auto; padding: 0 32px;">
            Explore Collection
          </a>
        </div>
      </ng-template>
    </div>
  `
})
export class CartPageComponent {
  inputPromo = 'ALPINE20';

  readonly TrashIcon = Trash2;
  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly ArrowRightIcon = ArrowRight;
  readonly ArrowLeftIcon = ArrowLeft;
  readonly BagIcon = ShoppingBag;
  readonly TagIcon = Tag;

  constructor(public cart: CartService, private toast: ToastService, public auth: AuthService) {}

  applyPromoCode() {
    if (!this.inputPromo) return;
    const res = this.cart.applyPromo(this.inputPromo);
    this.toast.show(res.message);
  }
}
