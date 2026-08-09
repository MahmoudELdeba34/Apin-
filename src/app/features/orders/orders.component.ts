import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { LucideAngularModule, Package, Clock, MapPin, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  styles: [`
    .orders-container {
      max-width: 1000px;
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

    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .order-card {
      background: var(--surface);
      border: 1px solid var(--hair);
      overflow: hidden;
      transition: border-color 0.2s ease;
    }
    .order-card:hover {
      border-color: var(--accent);
    }

    .order-header {
      background: var(--surface-2);
      padding: 20px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
      border-bottom: 1px solid var(--hair);
    }
    .order-id {
      font-family: 'JetBrains Mono', monospace;
      font-size: 15px;
      font-weight: 700;
      color: var(--ink);
    }
    .order-date {
      font-size: 12px;
      color: var(--graphite);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .status-badge {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 4px 12px;
      background: var(--ink);
      color: var(--paper);
    }

    .order-body {
      padding: 24px;
      display: grid;
      grid-template-columns: 1fr 260px;
      gap: 32px;
    }
    .items-table {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .item-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }
    .item-name {
      font-weight: 600;
      color: var(--ink);
    }
    .item-qty {
      font-size: 12px;
      color: var(--graphite);
      margin-left: 8px;
    }
    .item-price {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 600;
    }

    .order-summary {
      padding-left: 24px;
      border-left: 1px solid var(--hair);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .summary-lbl {
      font-size: 10px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--graphite);
      font-weight: 700;
    }
    .customer-info {
      font-size: 13px;
      color: var(--ink);
      line-height: 1.5;
    }
    .order-total-price {
      font-family: 'JetBrains Mono', monospace;
      font-size: 20px;
      font-weight: 700;
      color: var(--ink);
      margin-top: auto;
    }

    .empty-orders {
      text-align: center;
      padding: 80px 20px;
      border: 1px dashed var(--hair);
    }

    @media (max-width: 750px) {
      .order-body {
        grid-template-columns: 1fr;
      }
      .order-summary {
        padding-left: 0;
        border-left: none;
        padding-top: 16px;
        border-top: 1px solid var(--hair);
      }
    }
  `],
  template: `
    <div class="orders-container">
      <div class="page-header">
        <h1 class="page-title">YOUR ORDER HISTORY</h1>
        <span style="font-size: 13px; color: var(--graphite);">{{ myOrders().length }} order(s)</span>
      </div>

      <div *ngIf="myOrders().length > 0; else noOrders" class="orders-list">
        <div *ngFor="let order of myOrders()" class="order-card">
          <div class="order-header">
            <div>
              <div class="order-id">ORDER #{{ order.id }}</div>
              <div class="order-date">
                <lucide-icon [img]="ClockIcon" [size]="12"></lucide-icon> Placed on {{ order.date }}
              </div>
            </div>
            <span class="status-badge">{{ order.status }}</span>
          </div>

          <div class="order-body">
            <!-- ITEMS -->
            <div class="items-table">
              <div class="summary-lbl">Purchased Timepieces</div>
              <div *ngFor="let item of order.items" class="item-row">
                <div>
                  <span class="item-name">{{ item.name }}</span>
                  <span class="item-qty">x{{ item.qty }}</span>
                </div>
                <span class="item-price">{{ (item.price * item.qty) | number:'1.0-0' }} ج.م</span>
              </div>
            </div>

            <!-- CUSTOMER & TOTAL -->
            <div class="order-summary">
              <div class="summary-lbl">Shipping Destination</div>
              <div class="customer-info">
                <strong>{{ order.customer.name }}</strong><br>
                {{ order.customer.address }}, {{ order.customer.city }}<br>
                {{ order.customer.phone }}
              </div>

              <div style="margin-top: 12px;">
                <div class="summary-lbl">Total Amount</div>
                <div class="order-total-price">{{ order.total | number:'1.0-0' }} ج.م</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noOrders>
        <div class="empty-orders">
          <lucide-icon [img]="PackageIcon" [size]="48" style="color: var(--graphite);"></lucide-icon>
          <h2 style="font-family: 'Playfair Display', serif; font-size: 26px; margin: 16px 0 8px;">No orders found</h2>
          <p style="color: var(--graphite); margin-bottom: 28px; font-size: 14px;">You haven't placed any timepiece orders yet.</p>
          <a routerLink="/" class="alpine-btn-outline" style="text-decoration: none; padding: 12px 28px; display: inline-flex; align-items: center; gap: 8px;">
            Browse Collection <lucide-icon [img]="ArrowRightIcon" [size]="14"></lucide-icon>
          </a>
        </div>
      </ng-template>
    </div>
  `
})
export class OrdersComponent {
  readonly ClockIcon = Clock;
  readonly PackageIcon = Package;
  readonly MapPinIcon = MapPin;
  readonly ArrowRightIcon = ArrowRight;

  constructor(
    public productService: ProductService,
    public auth: AuthService
  ) {}

  myOrders = computed(() => {
    const userEmail = this.auth.user()?.email;
    const all = this.productService.orders();
    if (!userEmail) return all;
    return all.filter(o => o.customer.email === userEmail);
  });
}
