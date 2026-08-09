import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { ToastService } from '../../core/services/toast.service';
import { LucideAngularModule, X, Check } from 'lucide-angular';
import { Order } from '../../core/models/models';

@Component({
  selector: 'app-checkout-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  template: `
    <div *ngIf="!orderDone" style="
      position: fixed; inset: 0; background: rgba(11,11,12,0.5); z-index: 150;
      display: flex; align-items: center; justify-content: center; padding: 20px;
    " (click)="close.emit()">
      <div style="background: var(--paper); width: min(480px, 92vw); padding: 40px;" (click)="$event.stopPropagation()">
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
          <h3 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 24px; margin: 0;">CHECKOUT</h3>
          <button class="alpine-icon-btn" (click)="close.emit()">
            <lucide-icon [img]="XIcon" [size]="20"></lucide-icon>
          </button>
        </div>
        
        <form #f="ngForm" (ngSubmit)="placeOrder()" style="display: flex; flex-direction: column; gap: 16px;">
          <input name="name" [(ngModel)]="form.name" required class="alpine-input" placeholder="Full name" />
          <input name="email" [(ngModel)]="form.email" required type="email" class="alpine-input" placeholder="Email" />
          <input name="address" [(ngModel)]="form.address" required class="alpine-input" placeholder="Shipping address" />
          <div style="display: flex; gap: 16px;">
            <input name="city" [(ngModel)]="form.city" required class="alpine-input" placeholder="City" />
            <input name="phone" [(ngModel)]="form.phone" required class="alpine-input" placeholder="Phone" />
          </div>
          
          <div style="display: flex; justify-content: space-between; margin: 26px 0; font-size: 15px;">
            <span>Total due</span>
            <span style="font-family: 'JetBrains Mono', monospace;">{{ cart.cartTotal() | number:'1.0-0' }} ج.م</span>
          </div>
          
          <p style="font-size: 11px; color: var(--graphite); margin-bottom: 16px;">Demo checkout — no real payment is processed.</p>
          <button type="submit" class="alpine-btn" style="width: 100%;" [disabled]="!f.valid">Place Order</button>
        </form>
      </div>
    </div>

    <!-- Order confirmation state -->
    <div *ngIf="orderDone" style="
      position: fixed; inset: 0; background: rgba(11,11,12,0.5); z-index: 150;
      display: flex; align-items: center; justify-content: center; padding: 20px;
    " (click)="close.emit()">
      <div style="background: var(--paper); width: min(440px, 92vw); padding: 44px; text-align: center;" (click)="$event.stopPropagation()">
        <div style="
          width: 56px; height: 56px; border-radius: 50%; border: 1.5px solid var(--ink);
          display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;
        "><lucide-icon [img]="CheckIcon" [size]="26"></lucide-icon></div>
        <h3 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 26px; margin: 0 0 8px;">ORDER CONFIRMED</h3>
        <p style="font-size: 13px; color: var(--graphite); margin-bottom: 4px;">Order {{ orderDone.id }}</p>
        <p style="font-size: 13px; color: var(--graphite); margin-bottom: 24px;">{{ orderDone.items.length }} item(s) · {{ orderDone.total | number:'1.0-0' }} ج.م</p>
        <button class="alpine-btn" (click)="close.emit()">Continue Browsing</button>
      </div>
    </div>
  `
})
export class CheckoutModalComponent {
  @Output() close = new EventEmitter<void>();

  form = {
    name: '',
    email: '',
    address: '',
    city: '',
    phone: ''
  };

  orderDone: Order | null = null;

  readonly XIcon = X;
  readonly CheckIcon = Check;

  constructor(
    public auth: AuthService,
    public cart: CartService,
    private productService: ProductService,
    private toast: ToastService
  ) {
    this.form.name = this.auth.user()?.name || '';
    this.form.email = this.auth.user()?.email || '';
  }

  placeOrder() {
    const newOrder: Order = {
      id: 'ALP-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      customer: { ...this.form },
      items: this.cart.cartItems().map(l => ({ id: l.id, name: l.name, price: l.price, qty: l.qty })),
      total: this.cart.cartTotal(),
      status: 'Processing',
    };

    this.productService.addOrder(newOrder);
    this.cart.clearCart();
    this.orderDone = newOrder;
  }
}
