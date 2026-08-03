import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../../core/models/models';
import { WatchFaceComponent } from '../../../../shared/components/watch-face/watch-face.component';
import { LucideAngularModule, X, Plus, Minus, ShoppingBag, Shield, Zap, Droplets, Watch, ChevronLeft, ChevronRight } from 'lucide-angular';
import { CartService } from '../../../../core/services/cart.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],

  styles: [`
    .modal-backdrop {
      position: fixed; inset: 0;
      background: rgba(5,5,6,0.75);
      backdrop-filter: blur(8px);
      z-index: 150;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      animation: fadeIn 0.2s ease;
    }
    @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }

    .modal-panel {
      background: var(--paper);
      width: min(980px, 96vw);
      max-height: 92vh;
      overflow: hidden;
      display: flex;
      position: relative;
      animation: slideUp 0.26s cubic-bezier(0.22,1,0.36,1);
    }
    @keyframes slideUp {
      from { opacity:0; transform: translateY(24px) scale(0.97) }
      to   { opacity:1; transform: translateY(0) scale(1) }
    }

    /* ── IMAGE PANEL ── */
    .img-panel {
      flex: 0 0 46%;
      display: flex;
      flex-direction: column;
      background: #f0eee9;
      overflow: hidden;
      position: relative;
    }

    /* Main image area */
    .main-img-wrap {
      flex: 1;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .main-img {
      width: 100%; height: 100%;
      object-fit: cover;
      transition: opacity 0.28s ease, transform 0.5s ease;
    }
    .main-img.switching { opacity: 0; transform: scale(1.03); }

    /* Nav arrows */
    .img-arrow {
      position: absolute;
      top: 50%; transform: translateY(-50%);
      width: 34px; height: 34px;
      background: rgba(255,255,255,0.88);
      border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      color: var(--ink);
      transition: background 0.15s;
      z-index: 2;
    }
    .img-arrow:hover { background: #fff; }
    .img-arrow.left  { left: 10px; }
    .img-arrow.right { right: 10px; }

    /* Counter badge */
    .img-counter {
      position: absolute; bottom: 10px; right: 10px;
      background: rgba(11,11,12,0.55);
      color: #fff;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px; font-weight: 600;
      padding: 3px 8px;
      letter-spacing: 0.06em;
    }

    /* Top badges */
    .top-badge {
      position: absolute; top: 14px; left: 14px;
      background: var(--ink); color: var(--paper);
      font-size: 9px; font-weight: 700;
      letter-spacing: 0.16em; text-transform: uppercase;
      padding: 4px 10px; z-index: 3;
    }
    .stock-badge {
      position: absolute; bottom: 10px; left: 10px;
      font-size: 10px; font-weight: 600;
      letter-spacing: 0.07em; text-transform: uppercase;
      padding: 4px 10px;
      display: flex; align-items: center; gap: 5px;
      z-index: 3;
    }
    .stock-badge.in  { background: rgba(255,255,255,0.9); color: #166534; }
    .stock-badge.out { background: rgba(255,255,255,0.9); color: #991b1b; }
    .dot { width:6px; height:6px; border-radius:50%; }

    /* Thumbnail strip */
    .thumbs-strip {
      display: flex;
      gap: 6px;
      padding: 10px;
      background: #e8e6e1;
      overflow-x: auto;
      flex-shrink: 0;
      scrollbar-width: thin;
      scrollbar-color: rgba(11,11,12,0.2) transparent;
    }
    .thumb {
      flex-shrink: 0;
      width: 60px; height: 60px;
      object-fit: cover;
      cursor: pointer;
      border: 2px solid transparent;
      transition: all 0.18s ease;
      opacity: 0.65;
    }
    .thumb.active {
      border-color: var(--ink);
      opacity: 1;
    }
    .thumb:hover:not(.active) { opacity: 0.9; }

    /* ── DETAIL PANEL ── */
    .detail-panel {
      flex: 1;
      padding: 42px 42px 34px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .close-btn {
      position: absolute; top: 16px; right: 16px;
      width: 34px; height: 34px;
      border: 1px solid var(--hair); background: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      color: var(--graphite); transition: all 0.16s ease;
    }
    .close-btn:hover { background: var(--ink); color: var(--paper); border-color: var(--ink); }

    .coll-label {
      font-size: 10px; letter-spacing: 0.18em;
      color: var(--graphite); text-transform: uppercase; font-weight: 700;
      margin-bottom: 8px;
    }
    .prod-title {
      font-family: 'Playfair Display','Times New Roman',serif;
      font-size: clamp(24px,3vw,36px); font-weight: 700;
      line-height: 1.15; color: var(--ink); margin: 0 0 16px;
    }
    .prod-desc {
      font-size: 13px; line-height: 1.8; color: var(--graphite);
      margin: 0 0 22px; padding-bottom: 22px;
      border-bottom: 1px solid var(--hair);
    }

    /* Specs */
    .specs {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 1px; background: var(--hair);
      border: 1px solid var(--hair);
      margin-bottom: 24px;
    }
    .spec-cell {
      background: var(--paper); padding: 12px 14px;
      display: flex; flex-direction: column; gap: 5px;
    }
    .spec-lbl {
      font-size: 9px; letter-spacing: 0.12em;
      text-transform: uppercase; color: var(--graphite); font-weight: 600;
      display: flex; align-items: center; gap: 5px;
    }
    .spec-val {
      font-family: 'JetBrains Mono',monospace;
      font-size: 11px; color: var(--ink); font-weight: 500; line-height: 1.45;
    }

    /* Price */
    .price-row { display: flex; align-items: baseline; gap: 8px; margin-bottom: 20px; }
    .price-num {
      font-family: 'JetBrains Mono',monospace;
      font-size: 28px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em;
    }
    .price-cur { font-size: 15px; color: var(--graphite); }

    /* Actions */
    .action-row { display: flex; align-items: center; gap: 12px; margin-top: auto; }
    .qty-ctrl {
      display: flex; align-items: center;
      border: 1px solid var(--silver); flex-shrink: 0;
    }
    .qty-btn {
      width: 38px; height: 44px;
      background: none; border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      color: var(--ink); transition: background 0.15s;
    }
    .qty-btn:hover { background: var(--hair); }
    .qty-num {
      width: 36px; height: 44px; text-align: center;
      font-family: 'JetBrains Mono',monospace; font-size: 14px; font-weight: 600;
      border-left: 1px solid var(--silver); border-right: 1px solid var(--silver);
      display: flex; align-items: center; justify-content: center;
    }
    .add-btn {
      flex: 1; height: 44px;
      background: var(--ink); color: var(--paper);
      border: 1px solid var(--ink);
      font-family: 'Inter',sans-serif; font-size: 11px;
      font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 8px;
      transition: all 0.18s ease;
    }
    .add-btn:hover:not(:disabled) { background: var(--paper); color: var(--ink); }
    .add-btn:disabled { opacity: 0.35; cursor: not-allowed; }

    @media (max-width: 700px) {
      .modal-panel { flex-direction: column; }
      .img-panel { flex: 0 0 auto; height: 280px; }
      .thumbs-strip { padding: 8px; }
      .thumb { width: 50px; height: 50px; }
      .detail-panel { padding: 24px 18px 24px; }
      .specs { grid-template-columns: 1fr; }
    }
  `],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-panel" (click)="$event.stopPropagation()">

        <!-- IMAGE PANEL -->
        <div class="img-panel">
          <div class="main-img-wrap">
            <img [src]="currentImg()"
                 [alt]="product.name"
                 class="main-img"
                 [class.switching]="switching">

            <!-- arrows (only when multiple images) -->
            @if (allImages().length > 1) {
              <button class="img-arrow left" (click)="prev()">
                <lucide-icon [img]="PrevIcon" [size]="16"></lucide-icon>
              </button>
              <button class="img-arrow right" (click)="next()">
                <lucide-icon [img]="NextIcon" [size]="16"></lucide-icon>
              </button>
              <div class="img-counter">{{ activeIdx() + 1 }} / {{ allImages().length }}</div>
            }

            <div class="top-badge">{{ product.collection }}</div>
          </div>

          <!-- THUMBNAILS -->
          @if (allImages().length > 1) {
            <div class="thumbs-strip">
              @for (img of allImages(); track img; let i = $index) {
                <img [src]="img"
                     class="thumb"
                     [class.active]="activeIdx() === i"
                     (click)="setIdx(i)"
                     [alt]="'View ' + (i+1)">
              }
            </div>
          }
        </div>

        <!-- DETAIL PANEL -->
        <div class="detail-panel">
          <button class="close-btn" (click)="close.emit()">
            <lucide-icon [img]="XIcon" [size]="15"></lucide-icon>
          </button>

          <div class="coll-label">{{ product.collection }}</div>
          <h2 class="prod-title">{{ product.name }}</h2>
          <p class="prod-desc">{{ product.description }}</p>

          <div class="specs">
            <div class="spec-cell">
              <div class="spec-lbl"><lucide-icon [img]="WatchIcon" [size]="9"></lucide-icon> Case</div>
              <div class="spec-val">{{ product.caseSize }}</div>
            </div>
            <div class="spec-cell">
              <div class="spec-lbl"><lucide-icon [img]="ZapIcon" [size]="9"></lucide-icon> Movement</div>
              <div class="spec-val">{{ product.movement }}</div>
            </div>
            <div class="spec-cell">
              <div class="spec-lbl"><lucide-icon [img]="DropletsIcon" [size]="9"></lucide-icon> Water Resistance</div>
              <div class="spec-val">{{ product.water }}</div>
            </div>
            <div class="spec-cell">
              <div class="spec-lbl"><lucide-icon [img]="ShieldIcon" [size]="9"></lucide-icon> Strap</div>
              <div class="spec-val">{{ product.strap }}</div>
            </div>
          </div>

          <div class="price-row">
            <span class="price-num">{{ product.price | number:'1.0-0' }}</span>
            <span class="price-cur">ج.م</span>
          </div>

          <!-- stock line -->
          <div style="font-size:11px;color:var(--graphite);margin-bottom:18px;display:flex;align-items:center;gap:6px;">
            <span class="dot" [style.background]="product.stock > 0 ? '#166534' : '#991b1b'"></span>
            {{ product.stock > 0 ? product.stock + ' pieces in stock' : 'Sold Out' }}
          </div>

          <div class="action-row">
            <div class="qty-ctrl">
              <button class="qty-btn" (click)="qty = math.max(1, qty - 1)">
                <lucide-icon [img]="MinusIcon" [size]="13"></lucide-icon>
              </button>
              <div class="qty-num">{{ qty }}</div>
              <button class="qty-btn" (click)="qty = math.min(product.stock, qty + 1)">
                <lucide-icon [img]="PlusIcon" [size]="13"></lucide-icon>
              </button>
            </div>
            <button class="add-btn" [disabled]="product.stock === 0" (click)="addToCart()">
              <lucide-icon [img]="BagIcon" [size]="14"></lucide-icon>
              {{ product.stock === 0 ? 'Sold Out' : 'Add to Bag' }}
            </button>
          </div>
        </div>

      </div>
    </div>
  `
})
export class ProductModalComponent {
  @Input() product!: Product;
  @Output() close = new EventEmitter<void>();

  qty = 1;
  math = Math;
  switching = false;

  private _idx = signal(0);
  activeIdx = this._idx.asReadonly();

  allImages = computed<string[]>(() => {
    const rawImages: unknown = this.product.images;
    let list: string[] = [];

    if (typeof rawImages === 'string') {
      try {
        const parsed = JSON.parse(rawImages);
        if (Array.isArray(parsed)) {
          list = parsed;
        } else if (typeof parsed === 'string') {
          list = [parsed];
        }
      } catch (e) {
        list = [rawImages];
      }
    } else if (Array.isArray(rawImages)) {
      list = rawImages;
    }

    if (list.length > 0) return list;
    if (this.product.image) return [this.product.image];
    return [];
  });

  currentImg = computed(() => this.allImages()[this._idx()]);

  setIdx(i: number) {
    if (i === this._idx()) return;
    this.switching = true;
    setTimeout(() => {
      this._idx.set(i);
      this.switching = false;
    }, 180);
  }

  next() { this.setIdx((this._idx() + 1) % this.allImages().length); }
  prev() { this.setIdx((this._idx() - 1 + this.allImages().length) % this.allImages().length); }

  readonly XIcon = X;
  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly BagIcon = ShoppingBag;
  readonly ShieldIcon = Shield;
  readonly ZapIcon = Zap;
  readonly DropletsIcon = Droplets;
  readonly WatchIcon = Watch;
  readonly PrevIcon = ChevronLeft;
  readonly NextIcon = ChevronRight;

  constructor(private cartService: CartService, private toast: ToastService) {}

  addToCart() {
    this.cartService.addToCart(this.product, this.qty);
    this.toast.show(`Added ${this.product.name} to bag`);
    this.close.emit();
  }
}
