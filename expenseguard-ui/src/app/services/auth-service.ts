import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private token = signal<string | null>(null);

  isLoggedIn = computed(() => this.token() !== null);

  getToken(): string | null {
    return this.token();
  }

  login() {
    this.token.set('fake-jwt-token-123');
  }

  logout() {
    this.token.set(null);
  }
}