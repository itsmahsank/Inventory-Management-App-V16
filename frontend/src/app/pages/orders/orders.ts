import { Component } from '@angular/core';
import { OrderService } from '../../services/order-service';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSelectModule,
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatPaginatorModule,
  ],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css'],
})
export class Orders {
  orders: any[] = [];
  total = 0;

  page = 1;
  limit = 5;
  limits = [5, 10, 20];

  sortField = 'createdAt';
  sortOrder: 'asc' | 'desc' = 'asc';

  filters = { name: '', quantity: '', user: '', price: '' };

  statuses = ['pending', 'shipped', 'delivered', 'cancelled'];

  constructor(private orderService: OrderService, private toastr: ToastrService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService
      .getAllOrders({
        page: this.page,
        limit: this.limit,
        sortField: this.sortField,
        sortOrder: this.sortOrder,
        ...this.filters,
      })
      .subscribe((res) => {
        this.orders = res.orders;
        this.total = res.total;
      });
  }

  changePage(newPage: number) {
    if (newPage < 1 || newPage > Math.ceil(this.total / this.limit)) return;
    this.page = newPage;
    this.loadOrders();
  }

  changeLimit(newLimit: number) {
    this.limit = newLimit;
    this.page = 1;
    this.loadOrders();
  }

  toggleSort(field: string) {
    if (this.sortField === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortOrder = 'asc';
    }
    this.loadOrders();
  }

  applyFilters() {
    this.page = 1;
    this.loadOrders();
  }

  resetFilters() {
    this.filters = { name: '', quantity: '', user: '', price: '' };
    this.page = 1;
    this.limit = 5;
    this.sortField = 'createdAt';
    this.sortOrder = 'asc';
    this.loadOrders();
  }

  get totalPages() {
    return Math.ceil(this.total / this.limit);
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
    this.loadOrders();
  }

  changeStatus(orderId: string, newStatus: string) {
    this.orderService.updateOrderStatus(orderId, newStatus).subscribe({
      next: () => {
        this.toastr.success('Order status updated', '', { toastClass: 'ngx-toastr success-toast' });
        this.loadOrders();
      },
      error: () => {
        this.toastr.error('Failed to update status', '', { toastClass: 'ngx-toastr error-toast' });
      },
    });
  }
}
