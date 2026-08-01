import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthState } from '../../state/auth/auth.state';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authState = inject(AuthState);
  const router = inject(Router);

  const baseUrl = 'http://localhost:3000';
  const token = authState.token();
  const apiReq = req.clone({ url: `${baseUrl}${req.url}` });

  const authRequest = token
    ? apiReq.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : apiReq;

  return next(authRequest).pipe(
    catchError((error) => {
      if (error instanceof HttpErrorResponse && error.status == 401) {
        authState.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    }),
  );
};
