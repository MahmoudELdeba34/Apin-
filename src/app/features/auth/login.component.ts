import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { WatchFaceComponent } from '../../shared/components/watch-face/watch-face.component';
import { LucideAngularModule, Gift, Sparkles, CheckCircle2, User, Mail, Lock, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule, WatchFaceComponent],
  styles: [`
    .auth-page {
      min-height: calc(100vh - 140px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px 4vw;
      background: radial-gradient(circle at 10% 20%, #f9f9fb 0%, #edeef2 100%);
      animation: fadeIn 0.4s ease-out;
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

    .auth-card-wrapper {
      width: min(1040px, 100%);
      display: grid;
      grid-template-columns: 1fr 1.15fr;
      background: var(--paper);
      border: 1px solid rgba(0,0,0,0.08);
      box-shadow: 0 24px 64px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.04);
      border-radius: 16px;
      overflow: hidden;
    }

    /* LEFT HERO PANEL */
    .hero-panel {
      background: linear-gradient(145deg, #0b0b0c 0%, #16161e 100%);
      color: #ffffff;
      padding: 50px 40px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
    }
    .hero-panel::after {
      content: '';
      position: absolute;
      bottom: -60px;
      right: -60px;
      width: 220px;
      height: 220px;
      background: radial-gradient(circle, rgba(74, 222, 128, 0.12) 0%, rgba(0,0,0,0) 70%);
      border-radius: 50%;
      pointer-events: none;
    }
    .brand-header {
      font-family: 'Playfair Display', serif;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #ffffff;
    }
    .hero-watch-box {
      margin: 32px 0;
      display: flex;
      justify-content: center;
    }
    .promo-highlight {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(10px);
      border-radius: 12px;
      padding: 20px;
    }
    .badge-code-hero {
      background: #4ade80;
      color: #0b0b0c;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 4px;
      font-size: 11px;
      letter-spacing: 0.05em;
    }
    .feature-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 16px;
      font-size: 12px;
      color: rgba(255,255,255,0.75);
    }
    .feature-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* RIGHT FORM PANEL */
    .form-panel {
      padding: 50px 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .tab-header {
      display: flex;
      gap: 0;
      border-bottom: 2px solid #f1f2f6;
      margin-bottom: 32px;
    }
    .tab-btn {
      flex: 1;
      text-align: center;
      padding: 14px 0;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      color: var(--graphite);
      border-bottom: 2px solid transparent;
      margin-bottom: -2px;
      transition: all 0.2s ease;
    }
    .tab-btn.active {
      color: var(--ink);
      border-bottom-color: var(--ink);
    }

    /* Form Fields */
    .input-field-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 20px;
    }
    .input-label {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--graphite);
    }
    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }
    .input-icon {
      position: absolute;
      left: 14px;
      color: var(--graphite);
      pointer-events: none;
    }
    .custom-input {
      width: 100%;
      height: 48px;
      padding: 0 16px 0 44px;
      border: 1.5px solid #e2e8f0;
      border-radius: 8px;
      font-size: 14px;
      background: #fafafa;
      color: var(--ink);
      outline: none;
      transition: all 0.2s ease;
    }
    .custom-input:focus {
      border-color: var(--ink);
      background: #ffffff;
      box-shadow: 0 0 0 3px rgba(11,11,12,0.06);
    }
    .eye-toggle-btn {
      position: absolute;
      right: 14px;
      background: none;
      border: none;
      color: var(--graphite);
      cursor: pointer;
      padding: 4px;
    }

    .error-alert {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #991b1b;
      padding: 10px 14px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .submit-btn {
      height: 52px;
      width: 100%;
      background: var(--ink);
      color: var(--paper);
      border: 1px solid var(--ink);
      border-radius: 8px;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: all 0.2s ease;
      margin-top: 8px;
    }
    .submit-btn:hover:not(:disabled) {
      background: #1f1f2b;
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(0,0,0,0.15);
    }
    .submit-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    @media (max-width: 820px) {
      .auth-card-wrapper {
        grid-template-columns: 1fr;
      }
      .hero-panel {
        padding: 36px 28px;
      }
      .form-panel {
        padding: 36px 24px;
      }
    }
  `],
  template: `
    <div class="auth-page">
      <div class="auth-card-wrapper">
        
        <!-- LEFT: LUXURY HERO BRAND PANEL -->
        <div class="hero-panel">
          <div>
            <div class="brand-header">ALPINE</div>
            <div style="font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.5); margin-top: 4px;">Swiss Luxury Timepieces</div>
          </div>

          <div class="hero-watch-box">
            <app-watch-face [size]="200" [live]="true" [dark]="true"></app-watch-face>
          </div>

          <div class="promo-highlight">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 13px; color: #4ade80; margin-bottom: 6px;">
              <lucide-icon [img]="GiftIcon" [size]="16"></lucide-icon>
              <span>20% Welcome Offer Active</span>
            </div>
            <p style="margin: 0; font-size: 12px; opacity: 0.85; line-height: 1.5;">
              Create your account today and unlock <strong style="color: #ffffff;">20% OFF</strong> your first purchase with code <span class="badge-code-hero">ALPINE20</span>.
            </p>

            <div class="feature-list">
              <div class="feature-item">
                <lucide-icon [img]="CheckIcon" [size]="14" style="color: #4ade80;"></lucide-icon>
                <span>Insured worldwide express shipping</span>
              </div>
              <div class="feature-item">
                <lucide-icon [img]="CheckIcon" [size]="14" style="color: #4ade80;"></lucide-icon>
                <span>5-Year international warranty</span>
              </div>
              <div class="feature-item">
                <lucide-icon [img]="CheckIcon" [size]="14" style="color: #4ade80;"></lucide-icon>
                <span>100% Certified Swiss original timepieces</span>
              </div>
            </div>
          </div>
        </div>

        <!-- RIGHT: AUTH FORM PANEL -->
        <div class="form-panel">
          
          <div class="tab-header">
            <div class="tab-btn" [class.active]="tab === 'login'" (click)="setTab('login')">
              Sign In
            </div>
            <div class="tab-btn" [class.active]="tab === 'register'" (click)="setTab('register')">
              Create Account (20% OFF)
            </div>
          </div>

          <!-- REGISTER FORM -->
          <div *ngIf="tab === 'register'" style="display: flex; flex-direction: column;">
            <div style="margin-bottom: 24px;">
              <h2 style="font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700; margin: 0 0 6px;">Join the Alpine Club</h2>
              <p style="margin: 0; font-size: 13px; color: var(--graphite);">Register your account and claim your 20% welcome discount code.</p>
            </div>

            <div *ngIf="err" class="error-alert">{{ err }}</div>

            <form (ngSubmit)="register()" style="display: flex; flex-direction: column;">
              <div class="input-field-group">
                <label class="input-label">Full Name</label>
                <div class="input-wrapper">
                  <lucide-icon [img]="UserIcon" [size]="18" class="input-icon"></lucide-icon>
                  <input type="text" [(ngModel)]="rn" name="rn" placeholder="e.g. Mahmoud El-Deba" required class="custom-input">
                </div>
              </div>

              <div class="input-field-group">
                <label class="input-label">Email Address</label>
                <div class="input-wrapper">
                  <lucide-icon [img]="MailIcon" [size]="18" class="input-icon"></lucide-icon>
                  <input type="email" [(ngModel)]="re" name="re" placeholder="name@domain.com" required class="custom-input">
                </div>
              </div>

              <div class="input-field-group">
                <label class="input-label">Password</label>
                <div class="input-wrapper">
                  <lucide-icon [img]="LockIcon" [size]="18" class="input-icon"></lucide-icon>
                  <input [type]="showPassword ? 'text' : 'password'" [(ngModel)]="rp" name="rp" placeholder="••••••••" required class="custom-input">
                  <button type="button" class="eye-toggle-btn" (click)="showPassword = !showPassword">
                    <lucide-icon [img]="showPassword ? EyeOffIcon : EyeIcon" [size]="18"></lucide-icon>
                  </button>
                </div>
              </div>

              <div style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px 14px; border-radius: 6px; font-size: 12px; color: #166534; font-weight: 600; display: flex; align-items: center; gap: 8px; margin-bottom: 20px;">
                <lucide-icon [img]="SparklesIcon" [size]="16" style="color: #16a34a;"></lucide-icon>
                <span>Code ALPINE20 (20% OFF) will be auto-applied!</span>
              </div>

              <button type="submit" class="submit-btn" [disabled]="!rn || !re || !rp">
                Create Account & Claim 20% OFF <lucide-icon [img]="ArrowRightIcon" [size]="16"></lucide-icon>
              </button>
            </form>
          </div>

          <!-- LOGIN FORM -->
          <div *ngIf="tab === 'login'" style="display: flex; flex-direction: column;">
            <div style="margin-bottom: 24px;">
              <h2 style="font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700; margin: 0 0 6px;">Welcome Back</h2>
              <p style="margin: 0; font-size: 13px; color: var(--graphite);">Sign in to access your luxury timepiece collection & saved orders.</p>
            </div>

            <div *ngIf="err" class="error-alert">{{ err }}</div>

            <form (ngSubmit)="login()" style="display: flex; flex-direction: column;">
              <div class="input-field-group">
                <label class="input-label">Email Address</label>
                <div class="input-wrapper">
                  <lucide-icon [img]="MailIcon" [size]="18" class="input-icon"></lucide-icon>
                  <input type="email" [(ngModel)]="le" name="le" placeholder="name@domain.com" required class="custom-input">
                </div>
              </div>

              <div class="input-field-group">
                <label class="input-label">Password</label>
                <div class="input-wrapper">
                  <lucide-icon [img]="LockIcon" [size]="18" class="input-icon"></lucide-icon>
                  <input [type]="showPassword ? 'text' : 'password'" [(ngModel)]="lp" name="lp" placeholder="••••••••" required class="custom-input">
                  <button type="button" class="eye-toggle-btn" (click)="showPassword = !showPassword">
                    <lucide-icon [img]="showPassword ? EyeOffIcon : EyeIcon" [size]="18"></lucide-icon>
                  </button>
                </div>
              </div>

              <button type="submit" class="submit-btn" [disabled]="!le || !lp">
                Sign In to Vault <lucide-icon [img]="ArrowRightIcon" [size]="16"></lucide-icon>
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  `
})
export class LoginComponent {
  tab: 'login' | 'register' = 'login';
  showPassword = false;

  rn = '';
  re = '';
  rp = '';
  le = '';
  lp = '';
  err = '';

  readonly GiftIcon = Gift;
  readonly SparklesIcon = Sparkles;
  readonly CheckIcon = CheckCircle2;
  readonly UserIcon = User;
  readonly MailIcon = Mail;
  readonly LockIcon = Lock;
  readonly EyeIcon = Eye;
  readonly EyeOffIcon = EyeOff;
  readonly ShieldIcon = ShieldCheck;
  readonly ArrowRightIcon = ArrowRight;

  constructor(
    private auth: AuthService, 
    private cart: CartService,
    private router: Router,
    private toast: ToastService
  ) {}

  setTab(t: 'login' | 'register') {
    this.tab = t;
    this.err = '';
  }

  register() {
    this.auth.register(this.rn, this.re, this.rp).subscribe({
      next: () => {
        this.cart.applyPromo('ALPINE20');
        this.toast.show(`Welcome ${this.rn}! Your 20% discount (ALPINE20) is activated! 🎉`);
        this.router.navigate(['/cart']);
      },
      error: (e) => this.err = e.error?.error || 'Registration failed'
    });
  }

  login() {
    this.auth.login(this.le, this.lp).subscribe({
      next: () => {
        const user = this.auth.user();
        this.cart.applyPromo('ALPINE20');
        if (user?.role === 'admin') {
          this.toast.show('Signed in as Admin');
          this.router.navigate(['/admin']);
        } else {
          this.toast.show(`Welcome back ${user?.name}! 20% Discount Active`);
          this.router.navigate(['/']);
        }
      },
      error: (e) => this.err = e.error?.error || 'Invalid credentials'
    });
  }
}
