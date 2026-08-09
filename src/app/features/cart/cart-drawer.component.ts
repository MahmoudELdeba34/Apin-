import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { WatchFaceComponent } from '../../shared/components/watch-face/watch-face.component';
import { LucideAngularModule, X, Plus, Minus, Trash2 } from 'lucide-angular';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CommonModule, WatchFaceComponent, LucideAngularModule],
  template: `
    <div style="
      position: fixed; inset: 0; background: rgba(11,11,12,0.5); z-index: 150;
      display: flex; align-items: stretch; justify-content: flex-end;
    " (click)="close.emit()">
      <div style="
        background: var(--paper); width: min(420px, 92vw);
        display: flex; flex-direction: column;
      " (click)="$event.stopPropagation()">
        
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 22px 24px; border-bottom: 1px solid var(--hair);">
          <h3 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 20px; letter-spacing: 0.04em; margin: 0;">YOUR BAG</h3>
          <button class="alpine-icon-btn" (click)="close.emit()">
            <lucide-icon [img]="XIcon" [size]="20"></lucide-icon>
          </button>
        </div>
        
        <div style="flex: 1; overflow-y: auto; padding: 10px 24px;">
          <p *ngIf="cart.cartItems().length === 0" style="color: var(--graphite); font-size: 14px; margin-top: 30px;">Your bag is empty.</p>
          
          <div *ngFor="let l of cart.cartItems()" style="display: flex; gap: 14px; padding: 18px 0; border-bottom: 1px solid var(--hair);">
            <app-watch-face [size]="56" [seed]="l.seed"></app-watch-face>
            <div style="flex: 1;">
              <div style="font-weight: 600; font-size: 14px;">{{ l.name }}</div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--graphite); margin: 4px 0 8px;">
                {{ l.price | number:'1.0-0' }} ج.م
              </div>
              <div style="display: flex; align-items: center; gap: 10px;">
                <div style="display: flex; align-items: center; border: 1px solid var(--silver);">
                  <button class="alpine-icon-btn" (click)="cart.updateQty(l.id, l.qty - 1)" style="padding: 4px 8px;">
                    <lucide-icon [img]="MinusIcon" [size]="12"></lucide-icon>
                  </button>
                  <span style="width: 22px; text-align: center; font-size: 12px; font-family: 'JetBrains Mono', monospace;">{{ l.qty }}</span>
                  <button class="alpine-icon-btn" (click)="cart.updateQty(l.id, l.qty + 1)" style="padding: 4px 8px;">
                    <lucide-icon [img]="PlusIcon" [size]="12"></lucide-icon>
                  </button>
                </div>
                <button class="alpine-icon-btn" (click)="cart.removeFromCart(l.id)">
                  <lucide-icon [img]="Trash2Icon" [size]="14"></lucide-icon>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div *ngIf="cart.cartItems().length > 0" style="padding: 24px; border-top: 1px solid var(--hair);">
          <div style="display: flex; justify-content: space-between; margin-bottom: 16px; font-size: 15px;">
            <span>Subtotal</span>
            <span style="font-family: 'JetBrains Mono', monospace;">{{ cart.cartTotal() | number:'1.0-0' }} ج.م</span>
          </div>
          <button class="alpine-btn" style="width: 100%;" (click)="checkout.emit()">Checkout</button>
        </div>
        
      </div>
    </div>
  `
})
export class CartDrawerComponent {
  @Output() close = new EventEmitter<void>();
  @Output() checkout = new EventEmitter<void>();

  readonly XIcon = X;
  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly Trash2Icon = Trash2;

  constructor(public cart: CartService) {}
}
