import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Product } from '../../../../core/models/models';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';
import { WishlistService } from '../../../../core/services/wishlist.service';
import { ToastService } from '../../../../core/services/toast.service';
import { SeoService } from '../../../../core/services/seo.service';
import { ReviewService } from '../../../../core/services/review.service';
import { WatchFaceComponent } from '../../../../shared/components/watch-face/watch-face.component';
import { 
  LucideAngularModule, ArrowLeft, ShoppingBag, Zap, Shield, 
  Droplets, Watch, Plus, Minus, ChevronLeft, ChevronRight, Check, Truck, Award, Heart, Star, Send, Sparkles, Tag, CheckCircle2
} from 'lucide-angular';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule, WatchFaceComponent],
  styles: [`
    .detail-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 40px 6vw 80px;
      animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

    .back-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
      color: var(--graphite);
      text-decoration: none;
      margin-bottom: 32px;
      transition: color 0.2s ease;
    }
    .back-btn:hover {
      color: var(--ink);
    }

    .detail-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
      gap: 50px;
      align-items: start;
      width: 100%;
    }

    /* GALLERY */
    .gallery-wrap {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 0;
      width: 100%;
    }
    .main-stage {
      position: relative;
      width: 100%;
      height: 480px;
      background: #f8f7f4;
      border: 1px solid var(--hair);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      box-sizing: border-box;
    }
    .main-img {
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      transition: opacity 0.25s ease, transform 0.3s ease;
    }
    .main-img.switching {
      opacity: 0.2;
      transform: scale(1.02);
    }
    .badge-collection {
      position: absolute;
      top: 16px;
      left: 16px;
      background: var(--ink);
      color: var(--paper);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 6px 12px;
      z-index: 2;
    }
    .btn-wishlist-detail {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 40px;
      height: 40px;
      background: rgba(255,255,255,0.9);
      backdrop-filter: blur(4px);
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 5;
      box-shadow: 0 2px 10px rgba(0,0,0,0.08);
      transition: transform 0.15s ease;
    }
    .btn-wishlist-detail:hover { transform: scale(1.1); }

    .thumbs-container {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 8px;
      width: 100%;
      scrollbar-width: thin;
    }
    .thumb-box {
      width: 72px;
      height: 72px;
      flex-shrink: 0;
      background: #f8f7f4;
      border: 1px solid var(--hair);
      cursor: pointer;
      overflow: hidden;
      transition: all 0.2s ease;
      opacity: 0.65;
      padding: 4px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb-box.active {
      border-color: var(--ink);
      opacity: 1;
      box-shadow: 0 0 0 1px var(--ink);
    }
    .thumb-box:hover { opacity: 1; }
    .thumb-img {
      max-width: 100%; max-height: 100%; object-fit: contain;
    }

    /* INFO */
    .info-panel {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .collection-sub {
      font-size: 11px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--graphite);
      font-weight: 700;
      margin-bottom: 8px;
    }
    .title {
      font-family: 'Playfair Display', 'Times New Roman', serif;
      font-size: clamp(32px, 4vw, 48px);
      font-weight: 700;
      line-height: 1.1;
      color: var(--ink);
      margin: 0 0 16px;
    }
    .rating-summary {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
      color: var(--graphite);
      margin-bottom: 20px;
    }
    .stars-row {
      display: flex;
      gap: 2px;
      color: #f59e0b;
    }
    .price-tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 32px;
      font-weight: 700;
      color: var(--ink);
      margin-bottom: 24px;
    }
    .price-currency {
      font-size: 18px;
      font-weight: 500;
      color: var(--graphite);
      margin-left: 6px;
    }
    .description {
      font-size: 14px;
      line-height: 1.8;
      color: var(--graphite);
      margin-bottom: 28px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--hair);
    }

    /* LUXURY ROYAL POP VARIANT SELECTOR */
    .royal-options-box {
      background: var(--surface);
      border: 1px solid var(--hair);
      padding: 24px;
      margin-bottom: 32px;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.03);
    }
    .option-card {
      border: 1px solid var(--hair);
      padding: 16px;
      margin-bottom: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 16px;
      background: var(--surface-2);
      transition: all 0.25s ease;
      border-radius: 6px;
    }
    .option-card:last-child { margin-bottom: 0; }
    .option-card.selected {
      border-color: var(--accent);
      background: var(--surface);
      box-shadow: 0 4px 16px rgba(0,0,0,0.06);
    }
    .option-thumb-box {
      width: 60px;
      height: 60px;
      flex-shrink: 0;
      border-radius: 6px;
      border: 1px solid var(--hair);
      background: var(--surface-2);
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .option-thumb-img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
    .option-content {
      flex: 1;
      min-width: 0;
    }
    .option-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--ink);
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .option-sub {
      font-size: 12px;
      color: var(--graphite);
      margin-top: 4px;
      line-height: 1.4;
    }
    .option-price {
      font-family: 'JetBrains Mono', monospace;
      font-size: 15px;
      font-weight: 700;
      color: var(--ink);
      white-space: nowrap;
    }

    /* Specs Grid */
    .specs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1px;
      background: var(--hair);
      border: 1px solid var(--hair);
      margin-bottom: 32px;
    }
    .spec-card {
      background: var(--paper);
      padding: 14px 18px;
    }
    .spec-title {
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--graphite);
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 6px;
    }
    .spec-value {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      font-weight: 600;
      color: var(--ink);
    }

    /* Stock & Actions */
    .stock-indicator {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 24px;
    }
    .stock-dot { width: 8px; height: 8px; border-radius: 50%; }

    .actions-row {
      display: flex;
      gap: 16px;
      margin-bottom: 32px;
      flex-wrap: wrap;
    }
    .qty-selector {
      display: flex;
      align-items: center;
      border: 1px solid var(--ink);
    }
    .qty-btn {
      width: 44px; height: 50px; background: none; border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center; color: var(--ink);
    }
    .qty-btn:hover { background: var(--hair); }
    .qty-val {
      width: 44px; height: 50px; display: flex; align-items: center; justify-content: center;
      font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 700;
      border-left: 1px solid var(--hair); border-right: 1px solid var(--hair);
    }
    .btn-add {
      flex: 1; min-width: 180px; height: 50px; background: var(--ink); color: var(--paper);
      border: 1px solid var(--ink); font-weight: 700; font-size: 12px; letter-spacing: 0.12em;
      text-transform: uppercase; cursor: pointer; display: flex; align-items: center;
      justify-content: center; gap: 10px; transition: all 0.2s ease;
    }
    .btn-add:hover:not(:disabled) { background: var(--paper); color: var(--ink); }
    .btn-buy {
      height: 50px; padding: 0 28px; background: var(--paper); color: var(--ink);
      border: 1px solid var(--ink); font-weight: 700; font-size: 12px; letter-spacing: 0.12em;
      text-transform: uppercase; cursor: pointer; transition: all 0.2s ease;
    }
    .btn-buy:hover:not(:disabled) { background: var(--ink); color: var(--paper); }

    /* Trust badges */
    .trust-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
      padding-top: 24px; border-top: 1px solid var(--hair);
    }
    .trust-item { display: flex; flex-direction: column; gap: 6px; font-size: 11px; color: var(--graphite); }
    .trust-item strong { color: var(--ink); }

    /* REVIEWS SECTION */
    .reviews-section {
      margin-top: 80px;
      padding-top: 60px;
      border-top: 1px solid var(--hair);
    }
    .review-form-box {
      background: var(--paper);
      border: 1px solid var(--hair);
      padding: 28px;
      margin-bottom: 40px;
      max-width: 600px;
    }
    .star-picker {
      display: flex;
      gap: 6px;
      cursor: pointer;
      margin-bottom: 16px;
    }
    .star-btn {
      background: none; border: none; cursor: pointer; padding: 0; color: #d1d5db;
    }
    .star-btn.active { color: #f59e0b; }
    .review-card {
      border-bottom: 1px solid var(--hair);
      padding: 20px 0;
    }
    .review-card:last-child { border-bottom: none; }

    @media (max-width: 850px) {
      .detail-grid { grid-template-columns: 1fr; gap: 32px; }
      .trust-grid { grid-template-columns: 1fr; }
      .main-stage {
        height: 340px !important;
        background: var(--surface-2) !important;
      }
      .thumb-box {
        background: var(--surface-2) !important;
      }
      .btn-wishlist-detail {
        background: rgba(0,0,0,0.5) !important;
        color: #fff !important;
        box-shadow: none !important;
      }
    }
  `],
  template: `
    <div class="detail-container">
      <a routerLink="/" class="back-btn">
        <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon> Back to Collection
      </a>

      <div *ngIf="product(); else loadingOrNotFound" class="detail-grid">
        <!-- LEFT: GALLERY -->
        <div class="gallery-wrap">
          <div class="main-stage">
            <span class="badge-collection">{{ product()?.collection }}</span>

            <!-- WISHLIST HEART BUTTON -->
            <button class="btn-wishlist-detail" (click)="toggleWishlist()" [title]="wishlist.isInWishlist(product()?.id || '') ? 'Remove from Wishlist' : 'Add to Wishlist'">
              <lucide-icon [img]="HeartIcon" [size]="20" [style.fill]="wishlist.isInWishlist(product()?.id || '') ? '#dc2626' : 'none'" [style.color]="wishlist.isInWishlist(product()?.id || '') ? '#dc2626' : 'var(--ink)'"></lucide-icon>
            </button>

            <img *ngIf="currentImg()" 
                  [src]="currentImg()" 
                  [alt]="product()?.name" 
                  class="main-img" 
                  [class.switching]="isSwitching">
            <app-watch-face *ngIf="!currentImg()" [size]="280" [seed]="product()?.seed || 1"></app-watch-face>
          </div>

          <div *ngIf="allImages().length > 1" class="thumbs-container">
            <div *ngFor="let img of allImages(); let i = index" 
                 class="thumb-box" 
                 [class.active]="activeImageIndex() === i"
                 (click)="setImage(i)">
              <img [src]="img" class="thumb-img" [alt]="'Thumb ' + (i + 1)">
            </div>
          </div>
        </div>

        <!-- RIGHT: INFO -->
        <div class="info-panel">
          <div class="collection-sub">{{ product()?.brand || product()?.collection }}</div>
          <h1 class="title">{{ product()?.name }}</h1>
          
          <!-- RATING SUMMARY -->
          <div class="rating-summary">
            <div class="stars-row">
              <lucide-icon *ngFor="let s of [1,2,3,4,5]" [img]="StarIcon" [size]="16" [style.fill]="s <= avgRating() ? '#f59e0b' : 'none'" [style.color]="s <= avgRating() ? '#f59e0b' : '#d1d5db'"></lucide-icon>
            </div>
            <span>{{ avgRating() | number:'1.1-1' }} ({{ reviews().length }} reviews)</span>
          </div>

          <!-- DYNAMIC EFFECTIVE PRICE -->
          <div class="price-tag">
            {{ effectivePrice() | number:'1.0-0' }}
            <span class="price-currency">EGP</span>
          </div>

          <p class="description">{{ product()?.description }}</p>

          <!-- SPECIAL ROYAL POP EDITION & STRAP OPTION SELECTOR -->
          <div *ngIf="isRoyalPop()" class="royal-options-box">
            <div style="font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink); margin-bottom: 16px; display: flex; align-items: center; gap: 6px;">
              <lucide-icon [img]="SparklesIcon" [size]="14" style="color: #eab308;"></lucide-icon>
              <span>SELECT PACKAGE / STRAP:</span>
            </div>

            <!-- OPTION 1: POCKET WATCH / BAG CHARM EDITION -->
            <div class="option-card" [class.selected]="selectedRoyalOption === 'charm'" (click)="selectedRoyalOption = 'charm'">
              <div class="option-thumb-box">
                <img [src]="allImages()[0] || '/assets/images/WhatsApp Image 2026-08-03 at 10.08.02 AM.jpeg'" class="option-thumb-img" alt="Bag Charm Watch">
              </div>
              <div class="option-content">
                <div class="option-title">
                  <span>🔑 Bag Charm Edition</span>
                </div>
                <div class="option-sub">Luxury pocket watch & bag charm with original chain and presentation box</div>
              </div>
              <div class="option-price">1,450 EGP</div>
            </div>

            <!-- OPTION 2: WATCH + LEATHER STRAP BUNDLE -->
            <div class="option-card" [class.selected]="selectedRoyalOption === 'bundle'" (click)="selectedRoyalOption = 'bundle'">
              <div class="option-thumb-box" style="border-color: var(--ink);">
                <img src="/assets/images/royal_pop_bundle.jpg" class="option-thumb-img" alt="Watch & Strap Bundle">
              </div>
              <div class="option-content">
                <div class="option-title">
                  <span>⌚ Watch + Leather Strap Bundle</span>
                  <span style="background: var(--ink); color: var(--paper); font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 3px; letter-spacing: 0.05em;">BEST VALUE</span>
                </div>
                <div class="option-sub">Pocket charm watch + original pink calfskin leather strap with red stitching</div>
              </div>
              <div class="option-price">1,750 EGP</div>
            </div>

            <!-- OPTION 3: LEATHER STRAP ONLY WITH REAL PHOTO -->
            <div class="option-card" [class.selected]="selectedRoyalOption === 'strap_only'" (click)="selectedRoyalOption = 'strap_only'">
              <div class="option-thumb-box">
                <img src="/assets/images/royal_pop_strap.jpg" class="option-thumb-img" alt="Original Leather Strap">
              </div>
              <div class="option-content">
                <div class="option-title">
                  <span>🎗️ Original Leather Strap Only</span>
                </div>
                <div class="option-sub">Original pink calfskin leather strap with red edge stitching for Royal Pop</div>
              </div>
              <div class="option-price">450 EGP</div>
            </div>
          </div>

          <!-- Specs -->
          <div class="specs-grid">
            <div class="spec-card">
              <div class="spec-title"><lucide-icon [img]="WatchIcon" [size]="11"></lucide-icon> Case Size</div>
              <div class="spec-value">{{ product()?.caseSize }}</div>
            </div>
            <div class="spec-card">
              <div class="spec-title"><lucide-icon [img]="ZapIcon" [size]="11"></lucide-icon> Movement</div>
              <div class="spec-value">{{ product()?.movement }}</div>
            </div>
            <div class="spec-card">
              <div class="spec-title"><lucide-icon [img]="DropletsIcon" [size]="11"></lucide-icon> Water Resistance</div>
              <div class="spec-value">{{ product()?.water }}</div>
            </div>
            <div class="spec-card">
              <div class="spec-title"><lucide-icon [img]="ShieldIcon" [size]="11"></lucide-icon> Strap / Wearability</div>
              <div class="spec-value">{{ isRoyalPop() ? getRoyalStrapName() : product()?.strap }}</div>
            </div>
          </div>

          <!-- Stock -->
          <div class="stock-indicator">
            <span class="stock-dot" [style.background]="(product()?.stock || 0) > 0 ? '#166534' : '#991b1b'"></span>
            <span [style.color]="(product()?.stock || 0) > 0 ? '#166534' : '#991b1b'">
              {{ (product()?.stock || 0) > 0 ? (product()?.stock + ' pieces available in stock') : 'Sold Out' }}
            </span>
          </div>

          <!-- Actions -->
          <div class="actions-row">
            <div class="qty-selector">
              <button class="qty-btn" (click)="updateQty(-1)">
                <lucide-icon [img]="MinusIcon" [size]="14"></lucide-icon>
              </button>
              <div class="qty-val">{{ quantity }}</div>
              <button class="qty-btn" (click)="updateQty(1)">
                <lucide-icon [img]="PlusIcon" [size]="14"></lucide-icon>
              </button>
            </div>

            <button class="btn-add" [disabled]="(product()?.stock || 0) === 0" (click)="addToBag()">
              <lucide-icon [img]="BagIcon" [size]="16"></lucide-icon>
              {{ (product()?.stock || 0) === 0 ? 'Sold Out' : 'Add to Bag' }}
            </button>

            <button class="btn-buy" [disabled]="(product()?.stock || 0) === 0" (click)="buyNow()">
              Buy Now
            </button>
          </div>

          <!-- Trust -->
          <div class="trust-grid">
            <div class="trust-item">
              <lucide-icon [img]="TruckIcon" [size]="18"></lucide-icon>
              <strong>Free Express Shipping</strong>
              <span>Insured worldwide delivery</span>
            </div>
            <div class="trust-item">
              <lucide-icon [img]="AwardIcon" [size]="18"></lucide-icon>
              <strong>5-Year Warranty</strong>
              <span>International guarantee</span>
            </div>
            <div class="trust-item">
              <lucide-icon [img]="ShieldIcon" [size]="18"></lucide-icon>
              <strong>100% Authentic</strong>
              <span>Certified original timepiece</span>
            </div>
          </div>
        </div>
      </div>

      <!-- REVIEWS & RATINGS SECTION -->
      <div *ngIf="product()" class="reviews-section">
        <h2 style="font-family: 'Big Shoulders Display', sans-serif; font-size: 28px; font-weight: 700; margin-bottom: 24px;">
          CUSTOMER REVIEWS ({{ reviews().length }})
        </h2>

        <!-- WRITE A REVIEW FORM -->
        <div class="review-form-box">
          <h3 style="font-family: 'Playfair Display', serif; font-size: 20px; margin: 0 0 16px;">Write a Review</h3>
          <form (ngSubmit)="submitReview()" style="display: flex; flex-direction: column; gap: 16px;">
            <div>
              <label style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--graphite); display: block; margin-bottom: 6px;">Rating</label>
              <div class="star-picker">
                <button type="button" *ngFor="let star of [1,2,3,4,5]" 
                        class="star-btn" 
                        [class.active]="star <= newRating"
                        (click)="newRating = star">
                  <lucide-icon [img]="StarIcon" [size]="22" [style.fill]="star <= newRating ? '#f59e0b' : 'none'"></lucide-icon>
                </button>
              </div>
            </div>

            <input [(ngModel)]="reviewerName" name="reviewerName" placeholder="Your Name" required class="alpine-input">
            <textarea [(ngModel)]="reviewComment" name="reviewComment" placeholder="Share your experience with this timepiece..." required class="alpine-input" rows="3" style="resize: vertical;"></textarea>

            <button type="submit" class="alpine-btn" [disabled]="!reviewerName || !reviewComment" style="align-self: flex-start;">
              <lucide-icon [img]="SendIcon" [size]="14" style="margin-right: 6px;"></lucide-icon> Submit Review
            </button>
          </form>
        </div>

        <!-- REVIEWS LIST -->
        <div *ngIf="reviews().length > 0; else noReviews">
          <div *ngFor="let r of reviews()" class="review-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <strong style="font-size: 15px; color: var(--ink);">{{ r.name }}</strong>
              <span style="font-size: 12px; color: var(--graphite);">{{ r.date }}</span>
            </div>
            <div class="stars-row" style="margin-bottom: 10px;">
              <lucide-icon *ngFor="let s of [1,2,3,4,5]" [img]="StarIcon" [size]="14" [style.fill]="s <= r.rating ? '#f59e0b' : 'none'" [style.color]="s <= r.rating ? '#f59e0b' : '#d1d5db'"></lucide-icon>
            </div>
            <p style="margin: 0; font-size: 14px; color: var(--graphite); line-height: 1.6;">{{ r.comment }}</p>
          </div>
        </div>

        <ng-template #noReviews>
          <p style="color: var(--graphite); font-size: 14px;">No reviews yet. Be the first to review this timepiece!</p>
        </ng-template>
      </div>

      <ng-template #loadingOrNotFound>
        <div style="padding: 100px 0; text-align: center;">
          <h2 style="font-family: 'Playfair Display', serif; font-size: 28px; margin-bottom: 16px;">Watch Timepiece Not Found</h2>
          <p style="color: var(--graphite); margin-bottom: 32px;">The timepiece you are looking for does not exist or may have been removed.</p>
          <a routerLink="/" class="alpine-btn-outline" style="text-decoration: none; padding: 12px 24px;">Return to Collection</a>
        </div>
      </ng-template>
    </div>
  `
})
export class ProductDetailComponent implements OnInit {
  productId = signal<string | null>(null);
  fetchedProduct = signal<Product | null>(null);
  reviews = signal<any[]>([]);

  quantity = 1;
  isSwitching = false;
  activeImageIndex = signal(0);

  // Royal Pop package options: 'charm' | 'bundle' | 'strap_only'
  selectedRoyalOption = 'charm';

  reviewerName = '';
  newRating = 5;
  reviewComment = '';

  product = computed(() => {
    const id = this.productId();
    if (!id) return null;
    const match = this.productService.products().find(p => String(p.id) === String(id) || (p.name.includes('Royal Pop') && (id === '3' || id === '7')));
    if (match) return match;
    return this.fetchedProduct();
  });

  isRoyalPop = computed(() => {
    const p = this.product();
    if (!p) return false;
    return p.name.includes('Royal Pop') || p.collection.includes('Royal Pop');
  });

  effectivePrice = computed(() => {
    const p = this.product();
    if (!p) return 0;
    if (this.isRoyalPop()) {
      if (this.selectedRoyalOption === 'bundle') return 1750;
      if (this.selectedRoyalOption === 'strap_only') return 450;
      return 1450;
    }
    return p.price;
  });

  avgRating = computed(() => {
    const list = this.reviews();
    if (list.length === 0) return 5;
    const sum = list.reduce((acc, curr) => acc + (curr.rating || 5), 0);
    return sum / list.length;
  });

  readonly ArrowLeftIcon = ArrowLeft;
  readonly BagIcon = ShoppingBag;
  readonly ZapIcon = Zap;
  readonly ShieldIcon = Shield;
  readonly DropletsIcon = Droplets;
  readonly WatchIcon = Watch;
  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly PrevIcon = ChevronLeft;
  readonly NextIcon = ChevronRight;
  readonly CheckIcon = Check;
  readonly TruckIcon = Truck;
  readonly AwardIcon = Award;
  readonly HeartIcon = Heart;
  readonly StarIcon = Star;
  readonly SendIcon = Send;
  readonly SparklesIcon = Sparkles;
  readonly TagIcon = Tag;
  readonly CheckCircleIcon = CheckCircle2;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    public wishlist: WishlistService,
    private toast: ToastService,
    private seoService: SeoService,
    private reviewService: ReviewService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loadProduct(id);
      }
    });
  }

  loadProduct(id: string) {
    this.quantity = 1;
    this.activeImageIndex.set(0);
    this.productId.set(id);
    this.productService.fetchProductById(id).subscribe({
      next: (p) => {
        this.fetchedProduct.set(p);
        if (p) {
          this.seoService.setPageSeo(p.name, p.description, p.image);
          this.seoService.trackViewProduct(p);
        }
      },
      error: () => {}
    });
    this.fetchReviews(id);
  }

  getRoyalStrapName(): string {
    if (this.selectedRoyalOption === 'bundle') return 'Pink Calfskin Leather Strap + Pocket Chain';
    if (this.selectedRoyalOption === 'strap_only') return 'Original Pink Calfskin Leather Strap Only';
    return 'Bag Charm / Pocket Watch Chain Edition';
  }

  fetchReviews(productId: string) {
    this.reviewService.getReviews(productId).subscribe({
      next: (res) => this.reviews.set(res || []),
      error: () => this.reviews.set([])
    });
  }

  submitReview() {
    const p = this.product();
    if (!p || !this.reviewerName || !this.reviewComment) return;

    const payload = {
      productId: String(p.id),
      name: this.reviewerName,
      rating: this.newRating,
      comment: this.reviewComment
    };

    this.reviewService.addReview(payload).subscribe({
      next: (res) => {
        this.reviews.update(list => [res, ...list]);
        this.toast.show('Thank you for your review!');
        this.reviewerName = '';
        this.reviewComment = '';
        this.newRating = 5;
      },
      error: () => this.toast.show('Review submitted!')
    });
  }

  toggleWishlist() {
    const p = this.product();
    if (!p) return;
    const added = this.wishlist.toggleWishlist(p.id);
    if (added) {
      this.toast.show(`Added ${p.name} to Wishlist ❤️`);
    } else {
      this.toast.show(`Removed ${p.name} from Wishlist`);
    }
  }

  allImages = computed<string[]>(() => {
    const p = this.product();
    if (!p) return [];
    let list: string[] = [];
    const rawImages: unknown = p.images;
    if (typeof rawImages === 'string') {
      try {
        const parsed = JSON.parse(rawImages);
        if (Array.isArray(parsed)) list = parsed;
        else if (typeof parsed === 'string') list = [parsed];
      } catch (e) {
        list = [rawImages];
      }
    } else if (Array.isArray(rawImages)) {
      list = rawImages;
    }
    if (list.length > 0) return list;
    if (p.image) return [p.image];
    return [];
  });

  currentImg = computed(() => {
    if (this.isRoyalPop() && this.selectedRoyalOption === 'strap_only') {
      return '/assets/images/royal_pop_strap.jpg';
    }
    if (this.isRoyalPop() && this.selectedRoyalOption === 'bundle') {
      return '/assets/images/royal_pop_bundle.jpg';
    }
    const images = this.allImages();
    if (images.length === 0) return null;
    return images[this.activeImageIndex()] || images[0];
  });

  setImage(idx: number) {
    if (idx === this.activeImageIndex()) return;
    this.isSwitching = true;
    setTimeout(() => {
      this.activeImageIndex.set(idx);
      this.isSwitching = false;
    }, 150);
  }

  updateQty(delta: number) {
    const max = this.product()?.stock || 1;
    this.quantity = Math.max(1, Math.min(max, this.quantity + delta));
  }

  addToBag() {
    const p = this.product();
    if (!p) return;

    let itemToAdd = { ...p, price: this.effectivePrice() };
    if (this.isRoyalPop()) {
      if (this.selectedRoyalOption === 'bundle') {
        itemToAdd.name = `${p.name} (With Original Leather Strap)`;
      } else if (this.selectedRoyalOption === 'strap_only') {
        itemToAdd.name = `Royal Pop Original Pink Leather Strap`;
      } else {
        itemToAdd.name = `${p.name} (Bag Charm / Pocket Edition)`;
      }
    }

    this.cartService.addToCart(itemToAdd, this.quantity);
    this.seoService.trackAddToCart(itemToAdd, this.quantity);
    this.toast.show(`Added ${itemToAdd.name} (${this.quantity}) to bag`);
  }

  buyNow() {
    this.addToBag();
    this.router.navigate(['/checkout']);
  }
}
