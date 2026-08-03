import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavComponent } from './shared/components/nav/nav.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { CartService } from './core/services/cart.service';
import { AuthService } from './core/services/auth.service';
import { LucideAngularModule, Tag, Sparkles } from 'lucide-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    RouterOutlet,
    NavComponent,
    ToastComponent,
    LucideAngularModule
  ],
  styles: [`
    .promo-bar-wrap {
      background: #0b0b0c;
      color: #ffffff;
      overflow: hidden;
      white-space: nowrap;
      position: relative;
      padding: 10px 0;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      display: flex;
      align-items: center;
    }
    .promo-marquee-track {
      display: flex;
      align-items: center;
      gap: 48px;
      animation: marquee 22s linear infinite;
      will-change: transform;
    }
    .promo-bar-wrap:hover .promo-marquee-track {
      animation-play-state: paused;
    }
    @keyframes marquee {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }

    .promo-item {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }

    .promo-link {
      background: #ffffff;
      color: #0b0b0c;
      padding: 3px 10px;
      font-size: 10px;
      font-weight: 800;
      border-radius: 3px;
      text-decoration: none;
      margin-left: 6px;
      transition: all 0.2s ease;
      display: inline-block;
    }
    .promo-link:hover {
      background: #4ade80;
      color: #0b0b0c;
    }

    .badge-code {
      background: rgba(255,255,255,0.18);
      color: #ffffff;
      padding: 2px 7px;
      border-radius: 3px;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
    }
    .dot-sep {
      color: #4ade80;
      font-size: 14px;
    }
  `],
  template: `
    <!-- INFINITE MARQUEE PROMO ANNOUNCEMENT BAR -->
    <div class="promo-bar-wrap">
      <div class="promo-marquee-track">
        
        <ng-container *ngIf="!auth.user(); else loggedInMarquee">
          <!-- REPEAT ITEM 1 -->
          <div class="promo-item">
            <span>🎁 CREATE AN ACCOUNT TODAY AND GET <strong style="color: #4ade80;">20% OFF</strong> YOUR FIRST ORDER!</span>
            <span>USE CODE: <span class="badge-code">ALPIN20</span></span>
            <a routerLink="/login" class="promo-link">CLAIM 20% DISCOUNT</a>
            <span class="dot-sep">✦</span>
          </div>

          <!-- REPEAT ITEM 2 -->
          <div class="promo-item">
            <span>✨ PRECISION SWISS TIMEPIECES — INSURED WORLDWIDE EXPRESS SHIPPING</span>
            <span class="dot-sep">✦</span>
          </div>

          <!-- REPEAT ITEM 3 -->
          <div class="promo-item">
            <span>🎁 CREATE AN ACCOUNT TODAY AND GET <strong style="color: #4ade80;">20% OFF</strong> YOUR FIRST ORDER!</span>
            <span>USE CODE: <span class="badge-code">ALPIN20</span></span>
            <a routerLink="/login" class="promo-link">CLAIM 20% DISCOUNT</a>
            <span class="dot-sep">✦</span>
          </div>

          <!-- REPEAT ITEM 4 -->
          <div class="promo-item">
            <span>🏆 5-YEAR INTERNATIONAL WARRANTY ON ALL TIMEPIECES</span>
            <span class="dot-sep">✦</span>
          </div>

          <!-- REPEAT ITEM 5 FOR SEAMLESS LOOP -->
          <div class="promo-item">
            <span>🎁 CREATE AN ACCOUNT TODAY AND GET <strong style="color: #4ade80;">20% OFF</strong> YOUR FIRST ORDER!</span>
            <span>USE CODE: <span class="badge-code">ALPIN20</span></span>
            <a routerLink="/login" class="promo-link">CLAIM 20% DISCOUNT</a>
            <span class="dot-sep">✦</span>
          </div>

          <div class="promo-item">
            <span>✨ PRECISION SWISS TIMEPIECES — INSURED WORLDWIDE EXPRESS SHIPPING</span>
            <span class="dot-sep">✦</span>
          </div>
        </ng-container>

        <ng-template #loggedInMarquee>
          <div class="promo-item">
            <span><lucide-icon [img]="SparklesIcon" [size]="13" style="vertical-align: -2px; margin-right: 4px; color: #facc15;"></lucide-icon> WELCOME CLUB MEMBER! YOUR <strong style="color: #4ade80;">20% DISCOUNT</strong> IS ACTIVE</span>
            <span>CODE: <span class="badge-code">ALPIN20</span></span>
            <span class="dot-sep">✦</span>
          </div>

          <div class="promo-item">
            <span>✨ INSURED EXPRESS DELIVERY ON ALL ORDERS</span>
            <span class="dot-sep">✦</span>
          </div>

          <div class="promo-item">
            <span><lucide-icon [img]="SparklesIcon" [size]="13" style="vertical-align: -2px; margin-right: 4px; color: #facc15;"></lucide-icon> WELCOME CLUB MEMBER! YOUR <strong style="color: #4ade80;">20% DISCOUNT</strong> IS ACTIVE</span>
            <span>CODE: <span class="badge-code">ALPIN20</span></span>
            <span class="dot-sep">✦</span>
          </div>

          <div class="promo-item">
            <span>🏆 5-YEAR INTERNATIONAL WARRANTY ACTIVE</span>
            <span class="dot-sep">✦</span>
          </div>
        </ng-template>

      </div>
    </div>

    <app-nav></app-nav>
    <main style="min-height: calc(100vh - 220px);">
      <router-outlet></router-outlet>
    </main>
    <app-toast></app-toast>
    
    <footer style="
      border-top: 1px solid var(--hair); padding: 40px 6vw; margin-top: 60px;
      display: flex; justify-content: space-between; flex-wrap: wrap; gap: 16px;
      font-size: 13px; color: var(--graphite); letter-spacing: 0.04em; background: var(--paper);
    ">
      <span style="font-family: 'Playfair Display', 'Times New Roman', serif; font-weight: 700; font-size: 18px; color: var(--ink); letter-spacing: 0.1em; text-transform: uppercase;">ALPIN LUXURY TIMEPIECES</span>
      <span>© {{ year }} ALPIN — Precision Swiss Engineering</span>
    </footer>
  `
})
export class AppComponent {
  title = 'alpin';
  year = new Date().getFullYear();
  readonly TagIcon = Tag;
  readonly SparklesIcon = Sparkles;

  constructor(public cart: CartService, public auth: AuthService) {}
}
