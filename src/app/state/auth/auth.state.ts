import { computed, Injectable, signal } from '@angular/core';
import { User } from '../../models/users/user';

@Injectable({
  providedIn: 'root',
})
export class AuthState {
  token = signal<string | null>(localStorage.getItem('token'));
  user = signal<User | null>(null);
  isLoading = false;

  isAuthenticated = computed(() => !!this.token());

  setToken(token: string) {
    localStorage.setItem('token', token);
    this.token.set(token);
  }

  setUser(user: User) {
    this.user.set(user);
  }

  logout() {
    localStorage.removeItem('token');
    this.token.set(null);
    this.user.set(null);
  }
}
