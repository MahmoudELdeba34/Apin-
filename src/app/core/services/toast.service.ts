import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private messageSignal = signal<string | null>(null);

  get message() {
    return this.messageSignal;
  }

  show(msg: string) {
    this.messageSignal.set(msg);
    setTimeout(() => {
      if (this.messageSignal() === msg) {
        this.messageSignal.set(null);
      }
    }, 2200);
  }
}
