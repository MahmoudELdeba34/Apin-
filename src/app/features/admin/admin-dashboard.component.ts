import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/models';
import { ToastService } from '../../core/services/toast.service';
import { LucideAngularModule, Plus, Pencil, Trash2, X, Tag, Percent } from 'lucide-angular';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  styles: [`
    .badge-code {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      background: var(--ink);
      color: var(--paper);
      padding: 4px 10px;
      font-size: 11px;
      letter-spacing: 0.08em;
    }
  `],
  template: `
    <section style="padding: 40px 6vw;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; flex-wrap: wrap; gap: 16px;">
        <h2 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 28px; margin: 0;">ADMIN DASHBOARD</h2>
        <div style="display: flex; gap: 24px;">
          <div class="alpine-navlink" [style.opacity]="tab === 'products' ? 1 : 0.4" (click)="tab = 'products'">Products</div>
          <div class="alpine-navlink" [style.opacity]="tab === 'orders' ? 1 : 0.4" (click)="tab = 'orders'">Orders</div>
          <div class="alpine-navlink" [style.opacity]="tab === 'promos' ? 1 : 0.4" (click)="tab = 'promos'">Promo Codes</div>
        </div>
      </div>

      <!-- PRODUCTS TAB -->
      <div *ngIf="tab === 'products'">
        <div style="display: flex; justify-content: flex-end; margin-bottom: 16px;">
          <button class="alpine-btn" (click)="openForm('new')">
            <lucide-icon [img]="PlusIcon" [size]="13" style="vertical-align: -2px; margin-right: 6px;"></lucide-icon>Add Product
          </button>
        </div>
        
        <div style="border: 1px solid var(--hair); overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px; min-width: 640px;">
            <thead>
              <tr style="border-bottom: 1px solid var(--hair); text-align: left; color: var(--graphite);">
                <th style="padding: 12px 16px;">Name</th>
                <th>Collection</th>
                <th>Price</th>
                <th>Stock</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of products()" class="alpine-row" style="border-bottom: 1px solid var(--hair);">
                <td style="padding: 12px 16px; font-weight: 600;">{{ p.name }}</td>
                <td>{{ p.collection }}</td>
                <td style="font-family: 'JetBrains Mono', monospace;">{{ p.price | number:'1.0-0' }} ج.م</td>
                <td [style.color]="p.stock === 0 ? '#B4322A' : 'inherit'">{{ p.stock }}</td>
                <td style="padding: 12px 16px;">
                  <div style="display: flex; gap: 10px; justify-content: flex-end;">
                    <button class="alpine-icon-btn" (click)="openForm(p)"><lucide-icon [img]="PencilIcon" [size]="15"></lucide-icon></button>
                    <button class="alpine-icon-btn" (click)="deleteProduct(p.id)"><lucide-icon [img]="Trash2Icon" [size]="15"></lucide-icon></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ORDERS TAB -->
      <div *ngIf="tab === 'orders'">
        <div style="border: 1px solid var(--hair); overflow-x: auto;">
          <p *ngIf="orders().length === 0" style="padding: 24px; color: var(--graphite); font-size: 13px;">No orders yet.</p>
          <div *ngFor="let o of orders()" style="border-bottom: 1px solid var(--hair); padding: 18px;">
            <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 13px;">
              <span style="font-family: 'JetBrains Mono', monospace; font-weight: 600;">{{ o.id }}</span>
              <span style="color: var(--graphite);">{{ o.date }}</span>
              <span>{{ o.customer.name }} · {{ o.customer.email }}</span>
              <span style="font-family: 'JetBrains Mono', monospace;">{{ o.total | number:'1.0-0' }} ج.م</span>
              
              <select [ngModel]="o.status" (change)="changeStatus(o.id, $event)" style="
                padding: 4px 8px; font-size: 11px; font-weight: 700; text-transform: uppercase;
                border: 1px solid var(--hair); background: var(--paper); cursor: pointer; outline: none;
              ">
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div style="margin-top: 10px; font-size: 12px; color: var(--graphite);">
              <ng-container *ngFor="let it of o.items; let last = last">
                {{ it.name }} × {{ it.qty }}{{ !last ? '  ·  ' : '' }}
              </ng-container>
            </div>
          </div>
        </div>
      </div>

      <!-- PROMO CODES TAB -->
      <div *ngIf="tab === 'promos'">
        <!-- ADD PROMO CODE FORM -->
        <div style="background: var(--paper); border: 1px solid var(--hair); padding: 24px; margin-bottom: 32px; max-width: 500px;">
          <h3 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 20px; margin: 0 0 16px;">CREATE NEW PROMO CODE</h3>
          <form (ngSubmit)="createPromo()" style="display: flex; flex-direction: column; gap: 14px;">
            <div>
              <label style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--graphite); display: block; margin-bottom: 4px;">Promo Code Name</label>
              <input [(ngModel)]="newCode" name="newCode" placeholder="e.g. SUMMER30" required class="alpine-input" style="text-transform: uppercase;" />
            </div>

            <div>
              <label style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--graphite); display: block; margin-bottom: 4px;">Discount Percentage (%)</label>
              <input [(ngModel)]="newDiscount" name="newDiscount" type="number" min="1" max="99" placeholder="e.g. 30" required class="alpine-input" />
            </div>

            <button type="submit" class="alpine-btn" [disabled]="!newCode || !newDiscount" style="margin-top: 8px;">
              <lucide-icon [img]="PlusIcon" [size]="14" style="vertical-align: -2px; margin-right: 6px;"></lucide-icon> Create Promo Code
            </button>
          </form>
        </div>

        <!-- PROMO CODES TABLE -->
        <div style="border: 1px solid var(--hair); overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px; min-width: 500px;">
            <thead>
              <tr style="border-bottom: 1px solid var(--hair); text-align: left; color: var(--graphite);">
                <th style="padding: 12px 16px;">Promo Code</th>
                <th>Discount Percentage</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of promoCodes()" class="alpine-row" style="border-bottom: 1px solid var(--hair);">
                <td style="padding: 12px 16px;">
                  <span class="badge-code">{{ p.code }}</span>
                </td>
                <td style="font-family: 'JetBrains Mono', monospace; font-weight: 700; color: #166534;">
                  {{ p.discount }}% OFF
                </td>
                <td>
                  <span style="font-size: 11px; color: #166534; font-weight: 600; text-transform: uppercase;">ACTIVE</span>
                </td>
                <td style="padding: 12px 16px; text-align: right;">
                  <button class="alpine-icon-btn" (click)="deletePromo(p.id)" title="Delete promo code">
                    <lucide-icon [img]="Trash2Icon" [size]="15"></lucide-icon>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Product Form Modal -->
      <div *ngIf="editing" style="
        position: fixed; inset: 0; background: rgba(11,11,12,0.5); z-index: 150;
        display: flex; align-items: center; justify-content: center; padding: 20px;
      " (click)="editing = null">
        <div style="background: var(--paper); width: min(560px, 94vw); padding: 40px; max-height: 88vh; overflow-y: auto;" (click)="$event.stopPropagation()">
          
          <div style="display: flex; justify-content: space-between; margin-bottom: 24px;">
            <h3 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 22px; margin: 0;">{{ form.id ? 'EDIT PRODUCT' : 'ADD PRODUCT' }}</h3>
            <button class="alpine-icon-btn" (click)="editing = null">
              <lucide-icon [img]="XIcon" [size]="20"></lucide-icon>
            </button>
          </div>
          
          <form #pf="ngForm" (ngSubmit)="saveProduct()" style="display: flex; flex-direction: column; gap: 16px;">
            <input name="name" [(ngModel)]="form.name" required class="alpine-input" placeholder="Name" />
            <select name="collection" [(ngModel)]="form.collection" required class="alpine-input">
              <option *ngFor="let c of collections" [value]="c">{{ c }}</option>
            </select>
            <div style="display: flex; gap: 16px;">
              <input name="price" [(ngModel)]="form.price" required type="number" class="alpine-input" placeholder="Price (ج.م)" />
              <input name="stock" [(ngModel)]="form.stock" required type="number" class="alpine-input" placeholder="Stock" />
            </div>
            <div style="display: flex; gap: 16px;">
              <input name="caseSize" [(ngModel)]="form.caseSize" required class="alpine-input" placeholder="Case (e.g. 40mm Steel)" />
              <input name="movement" [(ngModel)]="form.movement" required class="alpine-input" placeholder="Movement" />
            </div>
            <div style="display: flex; gap: 16px;">
              <input name="water" [(ngModel)]="form.water" required class="alpine-input" placeholder="Water resistance" />
              <input name="strap" [(ngModel)]="form.strap" required class="alpine-input" placeholder="Strap" />
            </div>
            <input name="image" [(ngModel)]="form.image" class="alpine-input" placeholder="Image URL (e.g. Unsplash link)" />
            <textarea name="description" [(ngModel)]="form.description" required class="alpine-input" placeholder="Description" rows="3" style="resize: vertical;"></textarea>
            
            <div style="display: flex; gap: 12px; margin-top: 26px;">
              <button type="button" class="alpine-btn-outline" style="flex: 1;" (click)="editing = null">Cancel</button>
              <button type="submit" class="alpine-btn" style="flex: 1;" [disabled]="!pf.valid">Save</button>
            </div>
          </form>
          
        </div>
      </div>
    </section>
  `
})
export class AdminDashboardComponent implements OnInit {
  tab: 'products' | 'orders' | 'promos' = 'products';
  editing: any = null;
  form: any = {};
  collections = ['Classic', 'Professional', 'Sport', 'Heritage', 'Limited Edition'];

  newCode = '';
  newDiscount: number | null = null;

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly Trash2Icon = Trash2;
  readonly XIcon = X;
  readonly TagIcon = Tag;

  constructor(
    public productService: ProductService, 
    public cartService: CartService,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.productService.loadOrders();
    this.productService.loadProducts();
  }

  get products() { return this.productService.products; }
  get orders() { return this.productService.orders; }
  get promoCodes() { return this.cartService.promoCodes; }

  openForm(productOrNew: Product | 'new') {
    if (productOrNew === 'new') {
      this.form = { collection: 'Classic', price: null, stock: null };
      this.editing = 'new';
    } else {
      this.form = { ...productOrNew };
      this.editing = productOrNew;
    }
  }

  saveProduct() {
    if (this.form.id) {
      this.productService.updateProduct(this.form);
      this.toast.show('Product updated');
    } else {
      this.productService.addProduct(this.form);
      this.toast.show('Product added');
    }
    this.editing = null;
  }

  deleteProduct(id: number | string) {
    this.productService.deleteProduct(id);
    this.toast.show('Product removed');
  }

  createPromo() {
    if (!this.newCode || !this.newDiscount) return;
    this.cartService.addPromoCode(this.newCode, Number(this.newDiscount));
    this.toast.show(`Promo Code ${this.newCode.toUpperCase()} (${this.newDiscount}%) created!`);
    this.newCode = '';
    this.newDiscount = null;
  }

  deletePromo(id?: number | string) {
    if (!id) return;
    this.cartService.deletePromoCode(id);
    this.toast.show('Promo Code removed');
  }

  changeStatus(orderId: string, event: Event) {
    const target = event.target as HTMLSelectElement;
    if (target && target.value) {
      this.productService.updateOrderStatus(orderId, target.value);
      this.toast.show(`Order ${orderId} status set to ${target.value}`);
    }
  }
}
