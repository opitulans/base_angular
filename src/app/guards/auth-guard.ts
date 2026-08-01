import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthState } from '../state/auth/auth.state';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authState = inject(AuthState);

  console.log(route.url);
  console.log(state.url);

  if (authState.isAuthenticated()) {
    if (state.url == '/login') {
      return router.createUrlTree(['/']);
    }

    return true;
  }
  return router.createUrlTree(['/login']);
};
