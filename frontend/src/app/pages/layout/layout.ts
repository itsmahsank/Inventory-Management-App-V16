import { Component } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
})
export class Layout {
  isAdmin = false;
  isUser = false;
  sidebarOpen = true;

  constructor(private authService: AuthService, private router: Router) {
    const role = this.authService.getUserRole();
    this.isAdmin = role === 'admin';
    this.isUser = role === 'user';
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
