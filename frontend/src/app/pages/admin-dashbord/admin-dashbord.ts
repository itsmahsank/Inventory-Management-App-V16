import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { OrderService } from '../../services/order-service';
import { AuthService } from '../../services/auth-service';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { ToastrService } from 'ngx-toastr';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-admin-dashbord',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, DatePipe],
  templateUrl: './admin-dashbord.html',
  styleUrls: ['./admin-dashbord.css'],
})
export class AdminDashbord implements OnInit {
  totalProducts = 0;
  totalUsers = 0;
  totalOrders = 0;
  totalCategories = 0;

  recentOrders: any[] = [];
  stockTable: any[] = [];

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.productService.getProducts({ page: 1, limit: 1000 }).subscribe((res: any) => {
      const products = Array.isArray(res) ? res : res?.products ?? [];
      this.totalProducts = res?.total ?? products.length;
      this.stockTable = products;
    });

    this.productService.getCategories().subscribe((res) => {
      this.totalCategories = res.length;
    });

    this.orderService
      .getAllOrders({ page: 1, limit: 1000, sortField: 'createdAt', sortOrder: 'desc' })
      .pipe(
        catchError((err) => {
          this.toastr.show('Unauthorized to view orders', '', {
            toastClass: 'ngx-toastr error-toast',
          });
          return of({ orders: [] });
        })
      )
      .subscribe((res: any) => {
        const orders = Array.isArray(res) ? res : res?.orders ?? [];
        this.totalOrders = res?.total ?? orders.length; // ✅ use backend total
        this.recentOrders = orders.slice(0, 3); // ✅ latest 3
      });

    this.authService
      .getAllUsers()
      .pipe(
        catchError((err) => {
          this.toastr.show('Unauthorized to view users', '', {
            toastClass: 'ngx-toastr error-toast',
          });
          return of([]);
        })
      )
      .subscribe((res: any[]) => {
        this.totalUsers = res?.length ?? 0;
      });
  }
}
