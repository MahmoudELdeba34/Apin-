import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { LucideAngularModule, LogOut, User, ShoppingBag, Heart, Menu, X } from 'lucide-angular';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  styles: [`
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
    .nav-item:hover {
      opacity: 0.7;
    }
    .nav-item.active-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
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
    .icon-link:hover {
      background: var(--hair);
    }
    .badge-count {
      position: absolute;
      top: -2px;
      right: -4px;
      background: var(--ink);
      color: var(--paper);
      border-radius: 50%;
      width: 16px;
      height: 16px;
      font-size: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
    }
    .badge-heart {
      background: #dc2626;
    }

    .mobile-hamburger-btn {
      display: none;
      background: none;
      border: none;
      color: var(--ink);
      cursor: pointer;
      padding: 6px;
    }

    /* Mobile Navigation Overlay Drawer */
    .mobile-drawer {
      position: fixed;
      top: 61px;
      left: 0;
      right: 0;
      bottom: 0;
      background: var(--paper);
      z-index: 99;
      display: flex;
      flex-direction: column;
      padding: 32px 6vw;
      gap: 24px;
      border-top: 1px solid var(--hair);
      animation: slideDown 0.25s ease-out;
    }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }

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

    @media (max-width: 768px) {
      .mobile-hamburger-btn {
        display: flex;
        align-items: center;
      }
    }
  `],
  template: `
    <nav class="nav-container">
      <div style="display: flex; align-items: center; gap: 12px;">
        <button class="mobile-hamburger-btn" (click)="mobileMenuOpen = !mobileMenuOpen">
          <lucide-icon [img]="mobileMenuOpen ? XIcon : MenuIcon" [size]="22"></lucide-icon>
        </button>
        <a routerLink="/" (click)="mobileMenuOpen = false" class="brand-logo">ALPIN</a>
      </div>

      <!-- DESKTOP NAV LINKS -->
      <div class="nav-links alpin-hide-mobile">
        <a routerLink="/" [routerLinkActiveOptions]="{exact: true}" routerLinkActive="active-link" class="nav-item">Collection</a>
        <a routerLink="/track-order" routerLinkActive="active-link" class="nav-item">Track Order</a>
        <a *ngIf="auth.user()" routerLink="/orders" routerLinkActive="active-link" class="nav-item">My Orders</a>
        <a *ngIf="auth.user()?.role === 'admin'" routerLink="/admin" routerLinkActive="active-link" class="nav-item">Dashboard</a>
      </div>

      <!-- ACTIONS -->
      <div class="user-actions">
        <a routerLink="/wishlist" (click)="mobileMenuOpen = false" class="icon-link" title="Wishlist">
          <lucide-icon [img]="HeartIcon" [size]="19"></lucide-icon>
          <span *ngIf="wishlist.wishlistCount() > 0" class="badge-count badge-heart">{{ wishlist.wishlistCount() }}</span>
        </a>

        <a routerLink="/cart" (click)="mobileMenuOpen = false" class="icon-link" title="Bag">
          <lucide-icon [img]="ShoppingBagIcon" [size]="19"></lucide-icon>
          <span *ngIf="cart.cartCount() > 0" class="badge-count">{{ cart.cartCount() }}</span>
        </a>

        <ng-container *ngIf="auth.user(); else loggedOut">
          <span class="alpin-hide-mobile" style="font-size: 12px; color: var(--graphite); letter-spacing: 0.03em;">
            {{ auth.user()?.role === 'admin' ? 'Admin' : auth.user()?.name }}
          </span>
          <button class="alpin-icon-btn" (click)="auth.logout(); mobileMenuOpen = false" title="Sign out">
            <lucide-icon [img]="LogOutIcon" [size]="19"></lucide-icon>
          </button>
        </ng-container>
        
        <ng-template #loggedOut>
          <a routerLink="/login" (click)="mobileMenuOpen = false" class="icon-link" title="Sign in">
            <lucide-icon [img]="UserIcon" [size]="19"></lucide-icon>
          </a>
        </ng-template>
      </div>
    </nav>

    <!-- MOBILE MENU DRAWER -->
    <div *ngIf="mobileMenuOpen" class="mobile-drawer">
      <a routerLink="/" (click)="mobileMenuOpen = false" class="mobile-nav-link">Collection</a>
      <a routerLink="/track-order" (click)="mobileMenuOpen = false" class="mobile-nav-link">Track Order</a>
      <a routerLink="/wishlist" (click)="mobileMenuOpen = false" class="mobile-nav-link">Saved Wishlist ({{ wishlist.wishlistCount() }})</a>
      <a *ngIf="auth.user()" routerLink="/orders" (click)="mobileMenuOpen = false" class="mobile-nav-link">My Orders</a>
      <a *ngIf="auth.user()?.role === 'admin'" routerLink="/admin" (click)="mobileMenuOpen = false" class="mobile-nav-link">Admin Dashboard</a>
      
      <div style="margin-top: auto; padding-top: 20px; border-top: 1px solid var(--hair); display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 13px; color: var(--graphite);">
          {{ auth.user() ? auth.user()?.name : 'Guest User' }}
        </span>
        <button *ngIf="auth.user()" (click)="auth.logout(); mobileMenuOpen = false" class="alpin-btn-outline" style="padding: 8px 16px; font-size: 11px;">
          Sign Out
        </button>
        <a *ngIf="!auth.user()" routerLink="/login" (click)="mobileMenuOpen = false" class="alpin-btn" style="padding: 8px 16px; font-size: 11px; text-decoration: none;">
          Sign In (20% OFF)
        </a>
      </div>
    </div>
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

  constructor(
    public auth: AuthService,
    public cart: CartService,
    public wishlist: WishlistService
  ) {}
}
