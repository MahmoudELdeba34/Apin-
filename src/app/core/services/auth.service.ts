import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/models';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSignal = signal<User | null>(null);
  private apiUrl = `${environment.apiUrl}/auth`;
  private platformId = inject(PLATFORM_ID);
  
  constructor(private http: HttpClient) {
    this.checkToken();
  }

  get user() {
    return this.userSignal;
  }
  
  private checkToken() {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('alpin_token');
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          this.userSignal.set({ name: payload.name, email: payload.email, role: payload.role });
        } catch (e) {
          this.logout();
        }
      }
    }
  }

  register(name: string, email: string, password: string) {
    return this.http.post<{token: string}>(`${this.apiUrl}/register`, { name, email, password }).pipe(
      tap(res => this.handleAuth(res.token))
    );
  }

  login(email: string, password: string) {
    return this.http.post<{token: string}>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => this.handleAuth(res.token))
    );
  }

  private handleAuth(token: string) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('alpin_token', token);
    }
    const payload = JSON.parse(atob(token.split('.')[1]));
    this.userSignal.set({ name: payload.name, email: payload.email, role: payload.role });
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('alpin_token');
    }
    this.userSignal.set(null);
  }
}

