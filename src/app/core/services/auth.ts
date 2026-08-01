import { inject, Injectable } from '@angular/core';
import { AuthState } from '../../state/auth/auth.state';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private authState = inject(AuthState);
  private router = inject(Router);

  login(token: string) {
    this.authState.setToken(token);
  }
  logout() {
    this.authState.logout();
    this.router.navigate(['/login']);
  }
}
