import { Component } from '@angular/core';
import { OrderService } from '../../services/order-service';
import { PageEvent } from '@angular/material/paginator';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-orders',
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
    // Convert price to number if it exists
    const params: any = {
      page: this.page,
      limit: this.limit,
      sortField: this.sortField,
      sortOrder: this.sortOrder,
      ...this.filters,
    };
    
    // Ensure price is converted to number
    if (params.price && params.price !== '') {
      params.price = Number(params.price);
    }
    
    console.log('Frontend sending params:', params);
    
    this.orderService
      .getAllOrders(params)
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
