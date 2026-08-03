import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { Order, CartLine } from '../../core/models/models';
import { LucideAngularModule, ArrowLeft, Check, ShieldCheck, Truck, Lock } from 'lucide-angular';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  styles: [`
    .checkout-container {
      max-width: 1100px;
      margin: 0 auto;
      padding: 40px 6vw 80px;
      animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

    .page-header {
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--hair);
    }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--graphite);
      text-decoration: none;
      font-weight: 600;
      margin-bottom: 12px;
    }
    .back-link:hover { color: var(--ink); }
    .page-title {
      font-family: 'Big Shoulders Display', sans-serif;
      font-size: 36px;
      font-weight: 700;
      letter-spacing: 0.04em;
      margin: 0;
    }

    .checkout-grid {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 48px;
      align-items: start;
    }

    /* Form Card */
    .form-card {
      background: var(--paper);
      border: 1px solid var(--hair);
      padding: 32px;
    }
    .section-title {
      font-family: 'Big Shoulders Display', sans-serif;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: 0.04em;
      margin: 0 0 24px;
    }
    .form-group {
      margin-bottom: 20px;
    }
    .form-label {
      display: block;
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      font-weight: 700;
      color: var(--graphite);
      margin-bottom: 8px;
    }
    .form-input {
      width: 100%;
      height: 46px;
      padding: 0 14px;
      border: 1px solid var(--hair);
      background: var(--paper);
      font-family: inherit;
      font-size: 14px;
      color: var(--ink);
      box-sizing: border-box;
      transition: border-color 0.2s ease;
    }
    .form-input:focus {
      outline: none;
      border-color: var(--ink);
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    /* Payment selector */
    .payment-options {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 28px;
    }
    .payment-option {
      border: 1px solid var(--hair);
      padding: 16px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: all 0.2s ease;
    }
    .payment-option.selected {
      border-color: var(--ink);
      background: rgba(11, 11, 12, 0.02);
    }
    .pay-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--ink);
    }
    .pay-sub {
      font-size: 11px;
      color: var(--graphite);
    }

    /* Summary Card */
    .summary-box {
      background: var(--paper);
      border: 1px solid var(--hair);
      padding: 28px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      position: sticky;
      top: 100px;
    }
    .order-items {
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-height: 240px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .order-item-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
    }
    .item-title {
      font-weight: 600;
      color: var(--ink);
    }
    .item-qty {
      color: var(--graphite);
      font-size: 12px;
    }
    .item-price {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 600;
    }

    .total-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding-top: 16px;
      border-top: 1px solid var(--hair);
      font-weight: 700;
    }
    .total-price {
      font-family: 'JetBrains Mono', monospace;
      font-size: 24px;
      color: var(--ink);
    }

    .btn-place-order {
      width: 100%;
      height: 52px;
      background: var(--ink);
      color: var(--paper);
      border: 1px solid var(--ink);
      font-weight: 700;
      font-size: 12px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .btn-place-order:hover {
      background: var(--paper);
      color: var(--ink);
    }

    @media (max-width: 850px) {
      .checkout-grid { grid-template-columns: 1fr; }
      .form-row { grid-template-columns: 1fr; }
    }
  `],
  template: `
    <div class="checkout-container">
      <div class="page-header">
        <a routerLink="/cart" class="back-link">
          <lucide-icon [img]="ArrowLeftIcon" [size]="14"></lucide-icon> Return to Bag
        </a>
        <h1 class="page-title">CHECKOUT & SHIPPING</h1>
      </div>

      <div *ngIf="cart.cart().length > 0; else noItems" class="checkout-grid">
        <!-- FORM -->
        <div class="form-card">
          <h2 class="section-title">1. SHIPPING ADDRESS</h2>
          
          <form (ngSubmit)="placeOrder()">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" [(ngModel)]="name" name="name" required class="form-input" placeholder="e.g. John Doe">
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input type="email" [(ngModel)]="email" name="email" required class="form-input" placeholder="john@example.com">
              </div>

              <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="tel" [(ngModel)]="phone" name="phone" required class="form-input" placeholder="+20 100 000 0000">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Street Address</label>
              <input type="text" [(ngModel)]="address" name="address" required class="form-input" placeholder="House no, Street name, District">
            </div>

            <div class="form-group">
              <label class="form-label">City / Governorates</label>
              <input type="text" [(ngModel)]="city" name="city" required class="form-input" placeholder="Cairo, Alexandria, etc.">
            </div>

            <h2 class="section-title" style="margin-top: 36px;">2. PAYMENT METHOD</h2>
            
            <div class="payment-options">
              <div class="payment-option" [class.selected]="paymentMethod === 'cod'" (click)="paymentMethod = 'cod'">
                <div class="pay-title">Cash on Delivery</div>
                <div class="pay-sub">Pay upon receiving your watch</div>
              </div>

              <div class="payment-option" [class.selected]="paymentMethod === 'card'" (click)="paymentMethod = 'card'">
                <div class="pay-title">Credit / Debit Card</div>
                <div class="pay-sub">Secure online card payment</div>
              </div>
            </div>

            <div style="font-size: 12px; color: var(--graphite); display: flex; align-items: center; gap: 6px; margin-bottom: 24px;">
              <lucide-icon [img]="LockIcon" [size]="14"></lucide-icon>
              <span>256-Bit SSL Encrypted & Insured Checkout</span>
            </div>

            <button type="submit" class="btn-place-order">
              <lucide-icon [img]="ShieldIcon" [size]="16"></lucide-icon>
              Complete Purchase — {{ cart.finalTotal() | number:'1.0-0' }} ج.م
            </button>
          </form>
        </div>

        <!-- SUMMARY PREVIEW -->
        <div class="summary-box">
          <h2 class="section-title">ORDER SUMMARY</h2>

          <div class="order-items">
            <div *ngFor="let item of cart.cart()" class="order-item-row">
              <div>
                <div class="item-title">{{ item.name }}</div>
                <div class="item-qty">Qty: {{ item.qty }}</div>
              </div>
              <div class="item-price">{{ (item.price * item.qty) | number:'1.0-0' }} ج.م</div>
            </div>
          </div>

          <div style="padding-top: 14px; border-top: 1px solid var(--hair); display: flex; justify-content: space-between; font-size: 13px; color: var(--graphite);">
            <span>Subtotal</span>
            <span style="font-family: 'JetBrains Mono', monospace;">{{ cart.subtotal() | number:'1.0-0' }} ج.م</span>
          </div>

          <div *ngIf="cart.discountAmount() > 0" style="display: flex; justify-content: space-between; font-size: 13px; color: #166534; font-weight: 600;">
            <span>🎁 Welcome Discount ({{ cart.discountPercentage() }}%)</span>
            <span style="font-family: 'JetBrains Mono', monospace;">-{{ cart.discountAmount() | number:'1.0-0' }} ج.م</span>
          </div>

          <div style="display: flex; justify-content: space-between; font-size: 13px; color: var(--graphite);">
            <span>Shipping</span>
            <span style="color: #166534; font-weight: 600;">FREE</span>
          </div>

          <div class="total-row">
            <span>Total</span>
            <span class="total-price">{{ cart.finalTotal() | number:'1.0-0' }} ج.م</span>
          </div>
        </div>
      </div>

      <ng-template #noItems>
        <div style="padding: 80px 0; text-align: center;">
          <h2 style="font-family: 'Playfair Display', serif; font-size: 28px; margin-bottom: 16px;">No items to checkout</h2>
          <p style="color: var(--graphite); margin-bottom: 32px;">Add timepieces to your shopping bag before proceeding to checkout.</p>
          <a routerLink="/" class="btn-place-order" style="display: inline-flex; width: auto; padding: 0 32px; text-decoration: none;">
            Return to Collection
          </a>
        </div>
      </ng-template>
    </div>
  `
})
export class CheckoutPageComponent implements OnInit {
  name = '';
  email = '';
  phone = '';
  address = '';
  city = '';
  paymentMethod = 'cod';

  readonly ArrowLeftIcon = ArrowLeft;
  readonly LockIcon = Lock;
  readonly ShieldIcon = ShieldCheck;

  constructor(
    public cart: CartService,
    private productService: ProductService,
    private auth: AuthService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit() {
    const u = this.auth.user();
    if (u) {
      this.name = u.name || '';
      this.email = u.email || '';
    }
  }

  placeOrder() {
    if (!this.name || !this.email || !this.address || !this.phone) {
      this.toast.show('Please fill in all required shipping fields');
      return;
    }

    const orderId = 'ALP-' + Math.floor(100000 + Math.random() * 900000);
    const order: Order = {
      id: orderId,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      customer: {
        name: this.name,
        email: this.email,
        phone: this.phone,
        address: this.address,
        city: this.city || 'Cairo'
      },
      items: this.cart.cart().map((i: CartLine) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        qty: i.qty
      })),
      total: this.cart.finalTotal(),
      status: 'Processing'
    };

    this.productService.addOrder(order);
    this.cart.clearCart();
    this.toast.show(`Order ${orderId} placed successfully!`);
    this.router.navigate(['/orders']);
  }
}
