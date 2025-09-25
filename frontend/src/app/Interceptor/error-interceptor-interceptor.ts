import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';

import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'An unknown error occurred';

      if (error.error && error.error.message) {
        message = error.error.message;
      } else if (error.status === 401) {
        message = 'Unauthorized. Please log in again.';
        authService.logout();
      } else if (error.status === 403) {
        message = 'Forbidden. You do not have permission.';
      }

      authService.showError(message);
      return throwError(() => error);
    })
  );
};
