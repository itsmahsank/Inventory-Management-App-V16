import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { Layout } from './pages/layout/layout';
import { Products } from './pages/products/products';
import { Orders } from './pages/orders/orders';
import { AdminDashbord } from './pages/admin-dashbord/admin-dashbord';
import { UserOrders } from './pages/user-orders/user-orders';
import { UserDashbord } from './pages/user-dashbord/user-dashbord';
import { UserProducts } from './pages/user-products/user-products';
import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';
import { UserGuard } from './guards/user-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  {
    path: '',
    component: Layout,
    canActivate: [AuthGuard],
    children: [
      // Default: redirect to user dashboard
      { path: '', redirectTo: 'user/dashboard', pathMatch: 'full' },
      // Admin routes
      { path: 'admin/dashboard', component: AdminDashbord, canActivate: [AdminGuard] },
      { path: 'admin/products', component: Products, canActivate: [AdminGuard] },
      { path: 'admin/orders', component: Orders, canActivate: [AdminGuard] },

      // User routes
      { path: 'user/dashboard', component: UserDashbord, canActivate: [UserGuard] },
      { path: 'user/orders', component: UserOrders, canActivate: [UserGuard] },
      { path: 'user/products', component: UserProducts, canActivate: [UserGuard] },

      
    ]
  },

  { path: '**', redirectTo: 'login' }
];
