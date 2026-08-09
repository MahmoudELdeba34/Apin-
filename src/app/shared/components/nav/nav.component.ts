import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { LucideAngularModule, LogOut, User, ShoppingBag, Heart, Menu, X, LayoutGrid } from 'lucide-angular';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  styles: [`
    /* ── TOP NAV ── */
    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 6vw;
      border-bottom: 1px solid var(--hair);
      position: sticky;
      top: 0;
      background: var(--paper);
      z-index: 100;
      transition: background 0.3s, border-color 0.3s;
    }
    .brand-logo {
      font-family: 'Playfair Display', 'Times New Roman', serif;
      font-weight: 700;
      font-size: 24px;
      letter-spacing: 0.08em;
      cursor: pointer;
      text-decoration: none;
      color: var(--ink);
    }
    .nav-links {
      display: flex;
      gap: 28px;
      align-items: center;
    }
    .nav-item {
      text-decoration: none;
      color: var(--ink);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.04em;
      position: relative;
      padding-bottom: 4px;
      transition: opacity 0.2s ease;
    }
    .nav-item:hover { opacity: 0.7; }
    .nav-item.active-link::after {
      content: '';
      position: absolute;
      bottom: 0; left: 0; right: 0;
      height: 2px;
      background: var(--ink);
    }
    .user-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .icon-link {
      color: var(--ink);
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      padding: 6px;
      border-radius: 50%;
      transition: background 0.15s;
    }
    .icon-link:hover { background: var(--hair); }
    .badge-count {
      position: absolute;
      top: -2px; right: -4px;
      background: var(--ink);
      color: var(--paper);
      border-radius: 50%;
      width: 16px; height: 16px;
      font-size: 10px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700;
    }
    .badge-heart { background: #dc2626; }

    /* ── HAMBURGER (hidden on mobile — we use bottom bar instead) ── */
    .mobile-hamburger-btn {
      display: none;
      background: none;
      border: none;
      color: var(--ink);
      cursor: pointer;
      padding: 6px;
    }

    /* ── DESKTOP DRAWER (tablet fallback) ── */
    .mobile-drawer {
      position: fixed;
      top: 61px; left: 0; right: 0; bottom: 0;
      background: var(--paper);
      z-index: 99;
      display: flex;
      flex-direction: column;
      padding: 32px 6vw;
      gap: 24px;
      border-top: 1px solid var(--hair);
      animation: slideDown 0.25s ease-out;
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .mobile-nav-link {
      font-family: 'Big Shoulders Display', sans-serif;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: var(--ink);
      text-decoration: none;
      text-transform: uppercase;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--hair);
    }

    /* ══════════════════════════════════════════
       BOTTOM TAB BAR — Mobile only
       ══════════════════════════════════════════ */
    .bottom-tab-bar {
      display: none;
    }

    @media (max-width: 768px) {
      /* Nav on dark mobile */
      .nav-container {
        background: #111111;
        border-bottom: 1px solid rgba(255,255,255,0.07);
        padding: 13px 5vw;
      }
      .brand-logo { color: #f0eeea; font-size: 22px; }
      .icon-link  { color: #f0eeea; }
      .icon-link:hover { background: rgba(255,255,255,0.06); }
      .badge-count { background: #d4af37; color: #0a0a0a; }
      .badge-heart { background: #ef4444; color: #fff; }

      /* Hide hamburger — bottom bar replaces it */
      .mobile-hamburger-btn { display: none !important; }
      /* Hide the desktop action icons in nav — shown in tab bar instead */
      .nav-user-actions-mobile { display: none; }

      /* ── BOTTOM TAB BAR ── */
      .bottom-tab-bar {
        display: flex;
        position: fixed;
        bottom: 0; left: 0; right: 0;
        height: 64px;
        background: #111111;
        border-top: 1px solid rgba(255,255,255,0.08);
        z-index: 200;
        align-items: stretch;
        padding-bottom: env(safe-area-inset-bottom, 0px);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
      }
      .tab-item {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        color: #666;
        text-decoration: none;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        position: relative;
        transition: color 0.2s ease;
        cursor: pointer;
        background: none;
        border: none;
        padding: 0;
        -webkit-tap-highlight-color: transparent;
      }
      .tab-item:active { transform: scale(0.93); }
      .tab-item.tab-active {
        color: #d4af37;
      }
      .tab-item.tab-active::before {
        content: '';
        position: absolute;
        top: 0; left: 25%; right: 25%;
        height: 2px;
        background: #d4af37;
        border-radius: 0 0 2px 2px;
      }
      .tab-badge {
        position: absolute;
        top: 8px;
        right: calc(50% - 20px);
        background: #d4af37;
        color: #0a0a0a;
        border-radius: 10px;
        min-width: 16px;
        height: 16px;
        font-size: 9px;
        font-weight: 800;
        display: flex; align-items: center; justify-content: center;
        padding: 0 4px;
      }
      .tab-badge-red { background: #ef4444; color: #fff; }
    }

    @media (max-width: 900px) {
      .mobile-hamburger-btn { display: flex; align-items: center; }
    }
    @media (max-width: 768px) {
      .mobile-hamburger-btn { display: none !important; }
    }
  `],
  template: `
    <nav class="nav-container">
      <div style="display: flex; align-items: center; gap: 12px;">
        <button class="mobile-hamburger-btn" (click)="mobileMenuOpen = !mobileMenuOpen">
          <lucide-icon [img]="mobileMenuOpen ? XIcon : MenuIcon" [size]="22"></lucide-icon>
        </button>
        <a routerLink="/" (click)="mobileMenuOpen = false" class="brand-logo">ALPINE</a>
      </div>

      <!-- DESKTOP NAV LINKS -->
      <div class="nav-links alpine-hide-mobile">
        <a routerLink="/" [routerLinkActiveOptions]="{exact: true}" routerLinkActive="active-link" class="nav-item">Collection</a>
        <a routerLink="/track-order" routerLinkActive="active-link" class="nav-item">Track Order</a>
        <a *ngIf="auth.user()" routerLink="/orders" routerLinkActive="active-link" class="nav-item">My Orders</a>
        <a *ngIf="auth.user()?.role === 'admin'" routerLink="/admin" routerLinkActive="active-link" class="nav-item">Dashboard</a>
      </div>

      <!-- ACTIONS (desktop) -->
      <div class="user-actions alpine-hide-mobile">
        <a routerLink="/wishlist" class="icon-link" title="Wishlist">
          <lucide-icon [img]="HeartIcon" [size]="19"></lucide-icon>
          <span *ngIf="wishlist.wishlistCount() > 0" class="badge-count badge-heart">{{ wishlist.wishlistCount() }}</span>
        </a>
        <a routerLink="/cart" class="icon-link" title="Bag">
          <lucide-icon [img]="ShoppingBagIcon" [size]="19"></lucide-icon>
          <span *ngIf="cart.cartCount() > 0" class="badge-count">{{ cart.cartCount() }}</span>
        </a>
        <ng-container *ngIf="auth.user(); else loggedOut">
          <span style="font-size: 12px; color: var(--graphite); letter-spacing: 0.03em;">
            {{ auth.user()?.role === 'admin' ? 'Admin' : auth.user()?.name }}
          </span>
          <button class="alpine-icon-btn" (click)="auth.logout()" title="Sign out">
            <lucide-icon [img]="LogOutIcon" [size]="19"></lucide-icon>
          </button>
        </ng-container>
        <ng-template #loggedOut>
          <a routerLink="/login" class="icon-link" title="Sign in">
            <lucide-icon [img]="UserIcon" [size]="19"></lucide-icon>
          </a>
        </ng-template>
      </div>

      <!-- MOBILE: only cart badge shown in top bar -->
      <div class="user-actions" style="display:flex" [class.alpine-hide-mobile]="false">
        <a routerLink="/cart" class="icon-link alpine-show-mobile-only" title="Bag"
           style="display: none;"
           [style.display]="'flex'"
           [class]="'icon-link'">
        </a>
      </div>
    </nav>

    <!-- TABLET MENU DRAWER (between 520–768 replaced by bottom bar, but kept for 768–900) -->
    <div *ngIf="mobileMenuOpen" class="mobile-drawer">
      <a routerLink="/" (click)="mobileMenuOpen = false" class="mobile-nav-link">Collection</a>
      <a routerLink="/track-order" (click)="mobileMenuOpen = false" class="mobile-nav-link">Track Order</a>
      <a routerLink="/wishlist" (click)="mobileMenuOpen = false" class="mobile-nav-link">Saved Wishlist ({{ wishlist.wishlistCount() }})</a>
      <a *ngIf="auth.user()" routerLink="/orders" (click)="mobileMenuOpen = false" class="mobile-nav-link">My Orders</a>
      <a *ngIf="auth.user()?.role === 'admin'" routerLink="/admin" (click)="mobileMenuOpen = false" class="mobile-nav-link">Admin Dashboard</a>
      <div style="margin-top: auto; padding-top: 20px; border-top: 1px solid var(--hair); display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 13px; color: var(--graphite);">{{ auth.user() ? auth.user()?.name : 'Guest User' }}</span>
        <button *ngIf="auth.user()" (click)="auth.logout(); mobileMenuOpen = false" class="alpine-btn-outline" style="padding: 8px 16px; font-size: 11px;">Sign Out</button>
        <a *ngIf="!auth.user()" routerLink="/login" (click)="mobileMenuOpen = false" class="alpine-btn" style="padding: 8px 16px; font-size: 11px; text-decoration: none;">Sign In (20% OFF)</a>
      </div>
    </div>

    <!-- ══ BOTTOM TAB BAR (mobile ≤768px) ══ -->
    <nav class="bottom-tab-bar">
      <!-- Collection -->
      <a routerLink="/" routerLinkActive="tab-active" [routerLinkActiveOptions]="{exact:true}" class="tab-item">
        <lucide-icon [img]="GridIcon" [size]="20"></lucide-icon>
        <span>Shop</span>
      </a>

      <!-- Wishlist -->
      <a routerLink="/wishlist" routerLinkActive="tab-active" class="tab-item">
        <lucide-icon [img]="HeartIcon" [size]="20"></lucide-icon>
        <span>Saved</span>
        <span *ngIf="wishlist.wishlistCount() > 0" class="tab-badge tab-badge-red">{{ wishlist.wishlistCount() }}</span>
      </a>

      <!-- Cart -->
      <a routerLink="/cart" routerLinkActive="tab-active" class="tab-item">
        <lucide-icon [img]="ShoppingBagIcon" [size]="20"></lucide-icon>
        <span>Bag</span>
        <span *ngIf="cart.cartCount() > 0" class="tab-badge">{{ cart.cartCount() }}</span>
      </a>

      <!-- Account / Login -->
      <ng-container *ngIf="auth.user(); else guestTab">
        <button class="tab-item" (click)="auth.logout()">
          <lucide-icon [img]="LogOutIcon" [size]="20"></lucide-icon>
          <span>Sign Out</span>
        </button>
      </ng-container>
      <ng-template #guestTab>
        <a routerLink="/login" routerLinkActive="tab-active" class="tab-item">
          <lucide-icon [img]="UserIcon" [size]="20"></lucide-icon>
          <span>Sign In</span>
        </a>
      </ng-template>
    </nav>
  `
})
export class NavComponent {
  mobileMenuOpen = false;

  readonly LogOutIcon = LogOut;
  readonly UserIcon = User;
  readonly ShoppingBagIcon = ShoppingBag;
  readonly HeartIcon = Heart;
  readonly MenuIcon = Menu;
  readonly XIcon = X;
  readonly GridIcon = LayoutGrid;

  constructor(
    public auth: AuthService,
    public cart: CartService,
    public wishlist: WishlistService
  ) {}
}

