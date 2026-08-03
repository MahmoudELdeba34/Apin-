import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { LucideAngularModule, LogOut, User, ShoppingBag, Clock, Heart, Truck } from 'lucide-angular';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  styles: [`
    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 6vw;
      border-bottom: 1px solid var(--hair);
      position: sticky;
      top: 0;
      background: var(--paper);
      z-index: 100;
    }
    .brand-logo {
      font-family: 'Playfair Display', 'Times New Roman', serif;
      font-weight: 700;
      font-size: 26px;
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
  `],
  template: `
    <nav class="nav-container">
      <a routerLink="/" class="brand-logo">ALPIN</a>

      <div class="nav-links alpin-hide-mobile">
        <a routerLink="/" [routerLinkActiveOptions]="{exact: true}" routerLinkActive="active-link" class="nav-item">Collection</a>
        <a routerLink="/track-order" routerLinkActive="active-link" class="nav-item">Track Order</a>
        <a *ngIf="auth.user()" routerLink="/orders" routerLinkActive="active-link" class="nav-item">My Orders</a>
        <a *ngIf="auth.user()?.role === 'admin'" routerLink="/admin" routerLinkActive="active-link" class="nav-item">Dashboard</a>
      </div>

      <div class="user-actions">
        <a routerLink="/wishlist" class="icon-link" title="Wishlist">
          <lucide-icon [img]="HeartIcon" [size]="19"></lucide-icon>
          <span *ngIf="wishlist.wishlistCount() > 0" class="badge-count badge-heart">{{ wishlist.wishlistCount() }}</span>
        </a>

        <a routerLink="/cart" class="icon-link" title="Bag">
          <lucide-icon [img]="ShoppingBagIcon" [size]="19"></lucide-icon>
          <span *ngIf="cart.cartCount() > 0" class="badge-count">{{ cart.cartCount() }}</span>
        </a>

        <ng-container *ngIf="auth.user(); else loggedOut">
          <span class="alpin-hide-mobile" style="font-size: 12px; color: var(--graphite); letter-spacing: 0.03em;">
            {{ auth.user()?.role === 'admin' ? 'Admin' : auth.user()?.name }}
          </span>
          <button class="alpin-icon-btn" (click)="auth.logout()" title="Sign out">
            <lucide-icon [img]="LogOutIcon" [size]="19"></lucide-icon>
          </button>
        </ng-container>
        
        <ng-template #loggedOut>
          <a routerLink="/login" class="icon-link" title="Sign in">
            <lucide-icon [img]="UserIcon" [size]="19"></lucide-icon>
          </a>
        </ng-template>
      </div>
    </nav>
  `
})
export class NavComponent {
  readonly LogOutIcon = LogOut;
  readonly UserIcon = User;
  readonly ShoppingBagIcon = ShoppingBag;
  readonly HeartIcon = Heart;
  readonly TruckIcon = Truck;

  constructor(
    public auth: AuthService,
    public cart: CartService,
    public wishlist: WishlistService
  ) {}
}
