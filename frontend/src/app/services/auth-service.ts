import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/user';

  constructor(private http: HttpClient, private router: Router, private toastr: ToastrService) {}

  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  saveUser(data: any) {
    localStorage.setItem('user', JSON.stringify(data));

    if (data?.token) localStorage.setItem('token', data.token);
    const role = data?.user?.role ?? data?.role;
    if (role) localStorage.setItem('role', role);
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  getToken(): string | null {
    const user = this.getUser();
    if (user && typeof user.token === 'string') return user.token;
    const standalone = localStorage.getItem('token');
    return standalone ?? null;
  }

  getUserRole(): string {
    const authPayload = this.getUser();
    if (!authPayload) return '';

    if (typeof authPayload.role === 'string') return authPayload.role;
    if (authPayload.user && typeof authPayload.user.role === 'string') return authPayload.user.role;
    const role = localStorage.getItem('role');
    return role ?? '';
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  showSuccess(message: string) {
    this.toastr.success(message, '', {
      toastClass: 'ngx-toastr success-toast',
    });
  }

  showError(message: string) {
    this.toastr.error(message, '', {
      toastClass: 'ngx-toastr error-toast',
    });
  }
}
