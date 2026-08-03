import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';
import { LucideAngularModule, Check } from 'lucide-angular';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div *ngIf="toastService.message() as msg" style="
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
      background: var(--ink); color: var(--paper); padding: 13px 22px;
      font-size: 13px; letter-spacing: 0.03em; z-index: 200; display: flex; align-items: center; gap: 8px;
    ">
      <lucide-icon [img]="CheckIcon" [size]="15"></lucide-icon> {{ msg }}
    </div>
  `
})
export class ToastComponent {
  readonly CheckIcon = Check;
  constructor(public toastService: ToastService) {}
}
