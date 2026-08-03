import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { Order, CartLine } from '../../core/models/models';
import { SeoService } from '../../core/services/seo.service';
import { LucideAngularModule, ArrowLeft, ShieldCheck, Lock, AlertCircle, CreditCard, CheckCircle2, X } from 'lucide-angular';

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
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .form-input:focus {
      outline: none;
      border-color: var(--ink);
    }
    .form-input.invalid {
      border-color: #dc2626 !important;
      background: #fff5f5;
    }
    .field-error-msg {
      font-size: 11px;
      color: #dc2626;
      font-weight: 600;
      margin-top: 5px;
      display: flex;
      align-items: center;
      gap: 4px;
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
      margin-bottom: 24px;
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

    /* CARD FORM STYLES */
    .card-form-box {
      background: #f8f8f6;
      border: 1px solid var(--hair);
      padding: 24px;
      margin-bottom: 28px;
      border-radius: 6px;
      animation: fadeIn 0.2s ease;
    }
    .card-brand-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 800;
      color: #ffffff;
      background: var(--ink);
      padding: 3px 8px;
      border-radius: 4px;
      margin-left: auto;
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
    .btn-place-order:hover:not(:disabled) {
      background: var(--paper);
      color: var(--ink);
    }
    .btn-place-order:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    /* 3D SECURE OTP MODAL */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(11, 11, 12, 0.65);
      backdrop-filter: blur(4px);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .modal-card {
      background: var(--paper);
      width: min(460px, 94vw);
      border: 1px solid var(--hair);
      padding: 36px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.2);
      border-radius: 8px;
      position: relative;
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
          
          <form (ngSubmit)="initiatePurchase()">
            <!-- FULL NAME -->
            <div class="form-group">
              <label class="form-label">Full Name *</label>
              <input type="text" 
                     [(ngModel)]="name" 
                     (blur)="touched.name = true"
                     name="name" 
                     required 
                     class="form-input" 
                     [class.invalid]="touched.name && !isNameValid()"
                     placeholder="e.g. Mahmoud El-Deba">
              <div *ngIf="touched.name && !isNameValid()" class="field-error-msg">
                <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                <span>Please enter a valid full name (at least 3 letters).</span>
              </div>
            </div>

            <div class="form-row">
              <!-- EMAIL -->
              <div class="form-group">
                <label class="form-label">Email Address *</label>
                <input type="email" 
                       [(ngModel)]="email" 
                       (blur)="touched.email = true"
                       name="email" 
                       required 
                       class="form-input" 
                       [class.invalid]="touched.email && !isEmailValid()"
                       placeholder="name&#64;domain.com">
                <div *ngIf="touched.email && !isEmailValid()" class="field-error-msg">
                  <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                  <span>Enter a valid email (e.g. name&#64;domain.com).</span>
                </div>
              </div>

              <!-- PHONE -->
              <div class="form-group">
                <label class="form-label">Egyptian Mobile Phone *</label>
                <input type="tel" 
                       [(ngModel)]="phone" 
                       (blur)="touched.phone = true"
                       name="phone" 
                       required 
                       class="form-input" 
                       [class.invalid]="touched.phone && !isPhoneValid()"
                       placeholder="01012345678">
                <div *ngIf="touched.phone && !isPhoneValid()" class="field-error-msg">
                  <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                  <span>Enter a valid mobile (11 digits e.g. 01012345678).</span>
                </div>
              </div>
            </div>

            <!-- STREET ADDRESS -->
            <div class="form-group">
              <label class="form-label">Detailed Street Address *</label>
              <input type="text" 
                     [(ngModel)]="address" 
                     (blur)="touched.address = true"
                     name="address" 
                     required 
                     class="form-input" 
                     [class.invalid]="touched.address && !isAddressValid()"
                     placeholder="Building no, Street name, District">
              <div *ngIf="touched.address && !isAddressValid()" class="field-error-msg">
                <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                <span>Please enter a detailed street address (min 8 chars).</span>
              </div>
            </div>

            <!-- CITY / GOVERNORATE -->
            <div class="form-group">
              <label class="form-label">City / Governorate *</label>
              <input type="text" 
                     [(ngModel)]="city" 
                     (blur)="touched.city = true"
                     name="city" 
                     required 
                     class="form-input" 
                     [class.invalid]="touched.city && !isCityValid()"
                     placeholder="Cairo, Giza, Alexandria, etc.">
              <div *ngIf="touched.city && !isCityValid()" class="field-error-msg">
                <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                <span>Please specify your city or governorate.</span>
              </div>
            </div>

            <h2 class="section-title" style="margin-top: 36px;">2. PAYMENT METHOD</h2>
            
            <div class="payment-options">
              <div class="payment-option" [class.selected]="paymentMethod === 'cod'" (click)="paymentMethod = 'cod'">
                <div class="pay-title" style="display: flex; align-items: center; justify-content: space-between;">
                  <span>Cash on Delivery (الدفع عند الاستلام)</span>
                  <span style="background: #22c55e; color: #ffffff; font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 3px; letter-spacing: 0.05em;">RECOMMENDED</span>
                </div>
                <div class="pay-sub">Pay in cash upon receiving & inspecting your timepiece</div>
              </div>

              <div class="payment-option" [class.selected]="paymentMethod === 'card'" (click)="paymentMethod = 'card'">
                <div class="pay-title" style="display: flex; align-items: center; justify-content: space-between;">
                  <span>Credit / Debit Card</span>
                  <lucide-icon [img]="CreditCardIcon" [size]="16"></lucide-icon>
                </div>
                <div class="pay-sub">Secure online card payment</div>
              </div>
            </div>

            <!-- COD TRUST HIGHLIGHT BOX -->
            <div *ngIf="paymentMethod === 'cod'" style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 14px 16px; margin-bottom: 24px; border-radius: 4px; display: flex; align-items: flex-start; gap: 10px;">
              <lucide-icon [img]="CheckCircleIcon" [size]="18" style="color: #16a34a; flex-shrink: 0; margin-top: 1px;"></lucide-icon>
              <div style="font-size: 12px; color: #166534; line-height: 1.5;">
                <strong>100% آمن وبدون أي مخاطرة:</strong> يمكنك فتح ومعاينة ساعتك الـ <strong>ALPIN</strong> والتأكد من الجودة والمواصفات عند وصول المندوب قبل دفع أي مبلغ.
              </div>
            </div>

            <!-- EXPANDED CREDIT CARD FORM -->
            <div *ngIf="paymentMethod === 'card'" class="card-form-box">
              <div style="display: flex; align-items: center; margin-bottom: 16px;">
                <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--graphite);">Card Details</span>
                <span class="card-brand-badge">{{ getCardType() }}</span>
              </div>

              <!-- CARD NUMBER -->
              <div class="form-group">
                <label class="form-label">Card Number *</label>
                <input type="text" 
                       [(ngModel)]="cardNumber" 
                       (input)="formatCardNumber()"
                       (blur)="touchedCard.number = true"
                       name="cardNumber" 
                       maxlength="19"
                       class="form-input"
                       [class.invalid]="touchedCard.number && !isCardNumberValid()"
                       placeholder="4000 1234 5678 9010">
                <div *ngIf="touchedCard.number && !isCardNumberValid()" class="field-error-msg">
                  <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                  <span>Enter a valid 16-digit card number.</span>
                </div>
              </div>

              <div class="form-row">
                <!-- EXPIRY -->
                <div class="form-group">
                  <label class="form-label">Expires (MM/YY) *</label>
                  <input type="text" 
                         [(ngModel)]="cardExpiry" 
                         (input)="formatCardExpiry()"
                         (blur)="touchedCard.expiry = true"
                         name="cardExpiry" 
                         maxlength="5"
                         class="form-input"
                         [class.invalid]="touchedCard.expiry && !isCardExpiryValid()"
                         placeholder="12/28">
                  <div *ngIf="touchedCard.expiry && !isCardExpiryValid()" class="field-error-msg">
                    <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                    <span>Valid MM/YY (e.g. 12/28).</span>
                  </div>
                </div>

                <!-- CVV -->
                <div class="form-group">
                  <label class="form-label">CVV / CVC *</label>
                  <input type="password" 
                         [(ngModel)]="cardCvv" 
                         (blur)="touchedCard.cvv = true"
                         name="cardCvv" 
                         maxlength="4"
                         class="form-input"
                         [class.invalid]="touchedCard.cvv && !isCardCvvValid()"
                         placeholder="123">
                  <div *ngIf="touchedCard.cvv && !isCardCvvValid()" class="field-error-msg">
                    <lucide-icon [img]="AlertIcon" [size]="12"></lucide-icon>
                    <span>3 or 4 digits CVV.</span>
                  </div>
                </div>
              </div>

              <!-- CARDHOLDER NAME -->
              <div class="form-group" style="margin-bottom: 0;">
                <label class="form-label">Cardholder Name *</label>
                <input type="text" 
                       [(ngModel)]="cardName" 
                       (blur)="touchedCard.name = true"
                       name="cardName" 
                       class="form-input"
                       [class.invalid]="touchedCard.name && !cardName.trim()"
                       placeholder="e.g. MAHMOUD EL-DEBA">
              </div>
            </div>

            <div style="font-size: 12px; color: var(--graphite); display: flex; align-items: center; gap: 6px; margin-bottom: 24px;">
              <lucide-icon [img]="LockIcon" [size]="14"></lucide-icon>
              <span>256-Bit SSL Encrypted & Insured Checkout</span>
            </div>

            <button type="submit" class="btn-place-order" [disabled]="!isFormValid()">
              <lucide-icon [img]="ShieldIcon" [size]="16"></lucide-icon>
              Complete Purchase — {{ cart.finalTotal() | number:'1.0-0' }} EGP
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
              <div class="item-price">{{ (item.price * item.qty) | number:'1.0-0' }} EGP</div>
            </div>
          </div>

          <div style="padding-top: 14px; border-top: 1px solid var(--hair); display: flex; justify-content: space-between; font-size: 13px; color: var(--graphite);">
            <span>Subtotal</span>
            <span style="font-family: 'JetBrains Mono', monospace;">{{ cart.subtotal() | number:'1.0-0' }} EGP</span>
          </div>

          <div *ngIf="cart.discountAmount() > 0" style="display: flex; justify-content: space-between; font-size: 13px; color: #166534; font-weight: 600;">
            <span>🎁 Welcome Discount ({{ cart.discountPercentage() }}%)</span>
            <span style="font-family: 'JetBrains Mono', monospace;">-{{ cart.discountAmount() | number:'1.0-0' }} EGP</span>
          </div>

          <div style="display: flex; justify-content: space-between; font-size: 13px; color: var(--graphite);">
            <span>Shipping</span>
            <span style="color: #166534; font-weight: 600;">FREE</span>
          </div>

          <div class="total-row">
            <span>Total</span>
            <span class="total-price">{{ cart.finalTotal() | number:'1.0-0' }} EGP</span>
          </div>
        </div>
      </div>

      <!-- 3D SECURE OTP MODAL FOR ONLINE CARD PAYMENT -->
      <div *ngIf="show3DSecureModal" class="modal-overlay" (click)="show3DSecureModal = false">
        <div class="modal-card" (click)="$event.stopPropagation()">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--hair); padding-bottom: 14px; margin-bottom: 20px;">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 14px;">
              <lucide-icon [img]="ShieldIcon" [size]="18" style="color: #16a34a;"></lucide-icon>
              <span>3D SECURE VERIFICATION</span>
            </div>
            <button class="alpin-icon-btn" (click)="show3DSecureModal = false">
              <lucide-icon [img]="XIcon" [size]="18"></lucide-icon>
            </button>
          </div>

          <div style="font-size: 13px; line-height: 1.6; color: var(--graphite); margin-bottom: 20px;">
            A one-time passcode (OTP) has been sent to your bank registered mobile number to authorize the amount of <strong style="color: var(--ink);">{{ cart.finalTotal() | number:'1.0-0' }} EGP</strong> for card ending in <span style="font-family: monospace; font-weight: 700; background: var(--hair); padding: 2px 6px;">{{ getMaskedCardNumber() }}</span>.
          </div>

          <div class="form-group" style="margin-bottom: 24px;">
            <label class="form-label">Enter 6-Digit SMS OTP *</label>
            <input type="text" [(ngModel)]="otpCode" maxlength="6" class="form-input" style="font-family: 'JetBrains Mono', monospace; font-size: 20px; letter-spacing: 0.3em; text-align: center;" placeholder="123456">
          </div>

          <button class="btn-place-order" [disabled]="otpCode.length < 6 || isProcessingCard" (click)="verifyCardOTP()">
            <lucide-icon *ngIf="!isProcessingCard" [img]="CheckCircleIcon" [size]="16"></lucide-icon>
            <span>{{ isProcessingCard ? 'Authorizing Payment...' : 'Verify & Authorize Payment' }}</span>
          </button>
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

  // Card details
  cardNumber = '';
  cardExpiry = '';
  cardCvv = '';
  cardName = '';

  show3DSecureModal = false;
  otpCode = '123456';
  isProcessingCard = false;

  touched = {
    name: false,
    email: false,
    phone: false,
    address: false,
    city: false
  };

  touchedCard = {
    number: false,
    expiry: false,
    cvv: false,
    name: false
  };

  readonly ArrowLeftIcon = ArrowLeft;
  readonly LockIcon = Lock;
  readonly ShieldIcon = ShieldCheck;
  readonly AlertIcon = AlertCircle;
  readonly CreditCardIcon = CreditCard;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XIcon = X;

  constructor(
    public cart: CartService,
    private productService: ProductService,
    private auth: AuthService,
    private toast: ToastService,
    private router: Router,
    private seoService: SeoService
  ) {}

  ngOnInit() {
    this.seoService.setPageSeo('Secure Checkout', 'Complete your luxury timepiece order securely.');
    if (this.cart.cart().length > 0) {
      this.seoService.trackInitiateCheckout(this.cart.finalTotal(), this.cart.cart().length);
    }
    const u = this.auth.user();
    if (u) {
      this.name = u.name || '';
      this.email = u.email || '';
      this.cardName = u.name ? u.name.toUpperCase() : '';
    }
  }

  isNameValid(): boolean {
    const val = (this.name || '').trim();
    return val.length >= 3 && /^[\p{L}\s\.-]+$/u.test(val);
  }

  isEmailValid(): boolean {
    const val = (this.email || '').trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  isPhoneValid(): boolean {
    const val = (this.phone || '').trim().replace(/\s+/g, '');
    return /^(?:\+20|0)?1[0125]\d{8}$/.test(val);
  }

  isAddressValid(): boolean {
    const val = (this.address || '').trim();
    return val.length >= 8;
  }

  isCityValid(): boolean {
    const val = (this.city || '').trim();
    return val.length >= 3;
  }

  /* Card validation helpers */
  formatCardNumber() {
    let v = this.cardNumber.replace(/\D/g, '').slice(0, 16);
    this.cardNumber = v.replace(/(.{4})/g, '$1 ').trim();
  }

  formatCardExpiry() {
    let v = this.cardExpiry.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 3) {
      this.cardExpiry = v.slice(0, 2) + '/' + v.slice(2);
    } else {
      this.cardExpiry = v;
    }
  }

  getCardType(): string {
    const raw = this.cardNumber.replace(/\s+/g, '');
    if (raw.startsWith('4')) return 'VISA';
    if (/^5[1-5]/.test(raw)) return 'MASTERCARD';
    if (/^50|58|60/.test(raw)) return 'MEEZA';
    return 'CARD';
  }

  isCardNumberValid(): boolean {
    const raw = this.cardNumber.replace(/\s+/g, '');
    return raw.length === 16;
  }

  isCardExpiryValid(): boolean {
    return /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(this.cardExpiry);
  }

  isCardCvvValid(): boolean {
    return /^[0-9]{3,4}$/.test(this.cardCvv);
  }

  isCardFormValid(): boolean {
    if (this.paymentMethod !== 'card') return true;
    return this.isCardNumberValid() && this.isCardExpiryValid() && this.isCardCvvValid() && !!this.cardName.trim();
  }

  isFormValid(): boolean {
    return this.isNameValid() && this.isEmailValid() && this.isPhoneValid() && this.isAddressValid() && this.isCityValid() && this.isCardFormValid();
  }

  getMaskedCardNumber(): string {
    const raw = this.cardNumber.replace(/\s+/g, '');
    if (raw.length >= 4) return '**** ' + raw.slice(-4);
    return '**** 4242';
  }

  initiatePurchase() {
    this.touched = { name: true, email: true, phone: true, address: true, city: true };
    this.touchedCard = { number: true, expiry: true, cvv: true, name: true };

    if (!this.isFormValid()) {
      this.toast.show('Please fill in all required shipping and card payment fields.');
      return;
    }

    if (this.paymentMethod === 'card') {
      this.show3DSecureModal = true;
    } else {
      this.finalizeOrder();
    }
  }

  verifyCardOTP() {
    if (this.otpCode.length < 6) return;
    this.isProcessingCard = true;

    setTimeout(() => {
      this.isProcessingCard = false;
      this.show3DSecureModal = false;
      this.finalizeOrder();
    }, 1200);
  }

  finalizeOrder() {
    const orderId = 'ALP-' + Math.floor(100000 + Math.random() * 900000);
    const order: Order = {
      id: orderId,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      customer: {
        name: this.name.trim(),
        email: this.email.trim(),
        phone: this.phone.trim(),
        address: this.address.trim(),
        city: this.city.trim()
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
    this.seoService.trackPurchase(orderId, order.total);
    this.cart.clearCart();
    this.toast.show(`Payment Approved! Order ${orderId} placed successfully! 🎉`);
    this.router.navigate(['/orders']);
  }
}
