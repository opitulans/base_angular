import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthState } from '../state/auth/auth.state';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authState = inject(AuthState);

  console.log(state.url);
  if (state.url === '/login') {
    if (!authState.isAuthenticated()) { console.log("redirect"); return router.createUrlTree(['/']) };
  } else {
    if (authState.isAuthenticated()) { console.log("redirect"); return router.createUrlTree(['/login']) };
  }
  console.log("allow");
  return true
};
