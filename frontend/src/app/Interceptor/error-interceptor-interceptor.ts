import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let message = 'An unknown error occurred';

        if (error.error && error.error.message) {
          message = error.error.message;
        } else if (error.status === 401) {
          message = 'Unauthorized. Please log in again.';
          this.authService.logout();
        } else if (error.status === 403) {
          message = 'Forbidden. You do not have permission.';
        }

        this.authService.showError(message);
        return throwError(() => error);
      })
    );
  }
}
