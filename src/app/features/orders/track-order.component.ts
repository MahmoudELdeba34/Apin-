import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Order } from '../../core/models/models';
import { ProductService } from '../../core/services/product.service';
import { LucideAngularModule, Search, Package, Check, Truck, Clock, ShieldCheck, MapPin } from 'lucide-angular';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  styles: [`
    .track-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 6vw 80px;
      animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

    .page-title {
      font-family: 'Big Shoulders Display', sans-serif;
      font-size: 36px;
      font-weight: 700;
      letter-spacing: 0.04em;
      margin: 0 0 8px;
      text-align: center;
    }
    .page-sub {
      text-align: center;
      color: var(--graphite);
      font-size: 14px;
      margin-bottom: 36px;
    }

    /* Search Box */
    .search-box-wrap {
      display: flex;
      max-width: 520px;
      margin: 0 auto 48px;
      border: 1px solid var(--ink);
    }
    .search-input {
      flex: 1;
      height: 48px;
      padding: 0 16px;
      border: none;
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      text-transform: uppercase;
      outline: none;
    }
    .btn-search {
      height: 48px;
      padding: 0 24px;
      background: var(--ink);
      color: var(--paper);
      border: none;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Order Result Card */
    .order-result-card {
      background: var(--surface);
      border: 1px solid var(--hair);
      padding: 32px;
    }

    /* Stepper Timeline */
    .stepper {
      display: flex;
      justify-content: space-between;
      position: relative;
      margin: 32px 0 48px;
    }
    .stepper::before {
      content: '';
      position: absolute;
      top: 18px;
      left: 10%;
      right: 10%;
      height: 2px;
      background: var(--hair);
      z-index: 1;
    }
    .step-item {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      flex: 1;
      text-align: center;
    }
    .step-circle {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--surface-2);
      border: 2px solid var(--hair);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 700;
      color: var(--graphite);
      transition: all 0.3s ease;
    }
    .step-item.active .step-circle {
      border-color: var(--ink);
      background: var(--ink);
      color: var(--paper);
    }
    .step-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--graphite);
    }
    .step-item.active .step-label {
      color: var(--ink);
      font-weight: 700;
    }

    /* Order Details Grid */
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px;
      padding-top: 24px;
      border-top: 1px solid var(--hair);
    }
    .detail-block-title {
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--graphite);
      font-weight: 700;
      margin-bottom: 10px;
    }
    .item-line {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      margin-bottom: 6px;
    }

    @media (max-width: 650px) {
      .details-grid { grid-template-columns: 1fr; }
      .stepper { flex-direction: column; gap: 20px; align-items: flex-start; }
      .stepper::before { display: none; }
      .step-item { flex-direction: row; }
    }
  `],
  template: `
    <div class="track-container">
      <h1 class="page-title">TRACK YOUR ORDER</h1>
      <p class="page-sub">Enter your ALPINE order ID (e.g., ALP-123456) to check status & shipping timeline.</p>

      <!-- SEARCH FORM -->
      <form (ngSubmit)="trackOrder()" class="search-box-wrap">
        <input type="text" [(ngModel)]="searchId" name="searchId" placeholder="ALP-123456" class="search-input">
        <button type="submit" class="btn-search">
          <lucide-icon [img]="SearchIcon" [size]="14"></lucide-icon> Track
        </button>
      </form>

      <!-- ORDER DETAILS -->
      <div *ngIf="order" class="order-result-card">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 24px;">
          <div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 18px; font-weight: 700; color: var(--ink);">ORDER #{{ order.id }}</div>
            <div style="font-size: 12px; color: var(--graphite); margin-top: 4px;">Placed on {{ order.date }}</div>
          </div>
          <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; background: var(--ink); color: var(--paper); padding: 6px 14px;">
            Status: {{ order.status }}
          </div>
        </div>

        <!-- TIMELINE STEPPER -->
        <div class="stepper">
          <div class="step-item" [class.active]="getStepIndex(order.status) >= 1">
            <div class="step-circle">
              <lucide-icon [img]="CheckIcon" [size]="16"></lucide-icon>
            </div>
            <div class="step-label">Order Placed</div>
          </div>

          <div class="step-item" [class.active]="getStepIndex(order.status) >= 2">
            <div class="step-circle">
              <lucide-icon [img]="ClockIcon" [size]="16"></lucide-icon>
            </div>
            <div class="step-label">Processing</div>
          </div>

          <div class="step-item" [class.active]="getStepIndex(order.status) >= 3">
            <div class="step-circle">
              <lucide-icon [img]="TruckIcon" [size]="16"></lucide-icon>
            </div>
            <div class="step-label">Shipped</div>
          </div>

          <div class="step-item" [class.active]="getStepIndex(order.status) >= 4">
            <div class="step-circle">
              <lucide-icon [img]="ShieldCheckIcon" [size]="16"></lucide-icon>
            </div>
            <div class="step-label">Delivered</div>
          </div>
        </div>

        <!-- DETAILS BREAKDOWN -->
        <div class="details-grid">
          <div>
            <div class="detail-block-title">Timepiece Items</div>
            <div *ngFor="let item of order.items" class="item-line">
              <span>{{ item.name }} (x{{ item.qty }})</span>
              <span style="font-family: 'JetBrains Mono', monospace; font-weight: 600;">{{ (item.price * item.qty) | number:'1.0-0' }} ج.م</span>
            </div>
            <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--hair); font-size: 14px; font-weight: 700; display: flex; justify-content: space-between;">
              <span>Total Paid</span>
              <span style="font-family: 'JetBrains Mono', monospace;">{{ order.total | number:'1.0-0' }} ج.م</span>
            </div>
          </div>

          <div>
            <div class="detail-block-title">Shipping Address</div>
            <div style="font-size: 13px; line-height: 1.6; color: var(--ink);">
              <strong>{{ order.customer.name }}</strong><br>
              {{ order.customer.address }}, {{ order.customer.city }}<br>
              Phone: {{ order.customer.phone }}<br>
              Email: {{ order.customer.email }}
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="error" style="text-align: center; padding: 40px; border: 1px dashed var(--hair); color: #991b1b;">
        {{ error }}
      </div>
    </div>
  `
})
export class TrackOrderComponent implements OnInit {
  searchId = '';
  order: Order | null = null;
  error = '';

  readonly SearchIcon = Search;
  readonly CheckIcon = Check;
  readonly ClockIcon = Clock;
  readonly TruckIcon = Truck;
  readonly ShieldCheckIcon = ShieldCheck;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private productService: ProductService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const q = params['id'];
      if (q) {
        this.searchId = q;
        this.trackOrder();
      }
    });
  }

  trackOrder() {
    if (!this.searchId) return;
    this.error = '';
    const id = this.searchId.trim();

    // Check local service first
    const local = this.productService.orders().find(o => o.id.toUpperCase() === id.toUpperCase());
    if (local) {
      this.order = local;
      return;
    }

    // Otherwise fetch from server
    this.http.get<Order>(`${environment.apiUrl}/orders/track/${id}`).subscribe({
      next: (res) => {
        this.order = res;
      },
      error: () => {
        this.order = null;
        this.error = `Order "${id}" not found. Please check your reference code.`;
      }
    });
  }

  getStepIndex(status: string): number {
    const s = (status || '').toLowerCase();
    if (s.includes('deliver')) return 4;
    if (s.includes('ship')) return 3;
    if (s.includes('process')) return 2;
    return 1;
  }
}
