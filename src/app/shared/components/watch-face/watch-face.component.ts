import { Component, Input, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-watch-face',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 200 200" style="overflow: visible;">
      <circle cx="100" cy="100" r="97" [attr.fill]="bg" [attr.stroke]="fg" stroke-width="1.5" />
      <clipPath [attr.id]="clipId">
        <circle cx="100" cy="100" r="94" />
      </clipPath>
      <g [attr.clip-path]="'url(#' + clipId + ')'" [attr.opacity]="dark ? 0.35 : 0.09">
        <polygon points="-10,150 30,95 62,125 105,55 145,112 200,78 210,210 -10,210" [attr.fill]="fg" />
      </g>
      
      <ng-container *ngFor="let m of markers">
        <line 
          [attr.x1]="m.x1" [attr.y1]="m.y1" 
          [attr.x2]="m.x2" [attr.y2]="m.y2" 
          [attr.stroke]="fg" 
          [attr.stroke-width]="m.major ? 3 : 1.2" 
          stroke-linecap="round" 
        />
      </ng-container>

      <text x="100" y="45" text-anchor="middle" font-family="'Big Shoulders Display', sans-serif" font-weight="700" font-size="13" letter-spacing="4" [attr.fill]="fg">ALPINE</text>
      
      <line x1="100" y1="100" 
        [attr.x2]="100 + 44 * getSin(hourAngle)" 
        [attr.y2]="100 - 44 * getCos(hourAngle)" 
        [attr.stroke]="fg" stroke-width="4.5" stroke-linecap="round" />
        
      <line x1="100" y1="100" 
        [attr.x2]="100 + 64 * getSin(minAngle)" 
        [attr.y2]="100 - 64 * getCos(minAngle)" 
        [attr.stroke]="fg" stroke-width="3" stroke-linecap="round" />
        
      <line *ngIf="live" x1="100" y1="100" 
        [attr.x2]="100 + 72 * getSin(secAngle)" 
        [attr.y2]="100 - 72 * getCos(secAngle)" 
        [attr.stroke]="fg" stroke-width="1" stroke-linecap="round" opacity="0.7" />
        
      <circle cx="100" cy="100" r="4.5" [attr.fill]="fg" />
    </svg>
  `
})
export class WatchFaceComponent implements OnInit, OnDestroy {
  @Input() size: number = 200;
  @Input() live: boolean = false;
  @Input() seed: number = 0;
  @Input() dark: boolean = false;

  now = new Date();
  private timer: any;

  get seconds() { return this.live ? this.now.getSeconds() : (this.seed * 7) % 60; }
  get minutes() { return this.live ? this.now.getMinutes() : (this.seed * 13) % 60; }
  get hours() { return this.live ? this.now.getHours() % 12 : (this.seed * 2.6) % 12; }

  get secAngle() { return this.seconds * 6; }
  get minAngle() { return this.minutes * 6 + this.seconds * 0.1; }
  get hourAngle() { return this.hours * 30 + this.minutes * 0.5; }

  get fg() { return this.dark ? 'var(--paper)' : 'var(--ink)'; }
  get bg() { return this.dark ? 'var(--ink)' : 'var(--paper)'; }
  get clipId() { return `clip-${this.seed}-${this.dark ? 'd' : 'l'}`; }

  markers = Array.from({ length: 12 }).map((_, i) => {
    const a = i * 30;
    const major = i % 3 === 0;
    const x1 = 100 + 83 * this.getSin(a);
    const y1 = 100 - 83 * this.getCos(a);
    const x2 = 100 + (major ? 70 : 77) * this.getSin(a);
    const y2 = 100 - (major ? 70 : 77) * this.getCos(a);
    return { x1, y1, x2, y2, major };
  });

  rad(a: number) { return (a * Math.PI) / 180; }
  getSin(a: number) { return Math.sin(this.rad(a)); }
  getCos(a: number) { return Math.cos(this.rad(a)); }

  platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (this.live && isPlatformBrowser(this.platformId)) {
      this.timer = setInterval(() => {
        this.now = new Date();
      }, 1000);
    }
  }

  ngOnDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
}
