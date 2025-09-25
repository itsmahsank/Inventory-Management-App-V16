import { Component, OnDestroy } from '@angular/core';
import { OrderService } from '../../services/order-service';
import { ProductService } from '../../services/product-service';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { OrderDialog } from '../order-dialog/order-dialog';
import { ToastrService } from 'ngx-toastr';
import { Subscription, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    MatPaginatorModule,
  ],
  templateUrl: './user-orders.html',
  styleUrls: ['./user-orders.css'],
})
export class UserOrders implements OnDestroy {
  orders: any[] = [];
  products: any[] = [];

  total = 0;
  page = 1;
  limit = 5;
  limits = [5, 10, 20];
  limitOptions = [5, 10, 20];

  sortField = 'createdAt';
  sortOrder: 'asc' | 'desc' = 'desc';

  filters = { productName: '', quantity: '' };

  Math = Math;

  private ordersPollingSub?: Subscription;

  constructor(
    private orderService: OrderService,
    private productService: ProductService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadOrders();
    this.startOrdersPolling();
  }

  loadOrders() {
    const params = {
      page: this.page,
      limit: this.limit,
      sortField: this.sortField,
      sortOrder: this.sortOrder,
      name: this.filters.productName,
      quantity: this.filters.quantity,
    };

    this.orderService.getMyOrders(params).subscribe({
      next: (res: any) => {
        console.log('Orders response:', res);
        this.orders = res.orders || [];
        this.total = res.total || 0;
        console.log('Orders array:', this.orders);
        if (this.orders.length > 0) {
          console.log('First order:', this.orders[0]);
          console.log('First order products:', this.orders[0].products);
        } else {
          console.log('No orders found');
        }
      },
      error: (error) => {
        console.error('Error fetching orders:', error);
        this.orders = [];
        this.total = 0;
      },
    });
  }

  changePage(event: PageEvent | number) {
    if (typeof event === 'number') {
      this.page = event;
    } else {
      this.page = event.pageIndex + 1;
      this.limit = event.pageSize;
    }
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
    this.filters = { productName: '', quantity: '' };
    this.page = 1;
    this.limit = 5;
    this.sortField = 'createdAt';
    this.sortOrder = 'desc';
    this.loadOrders();
  }

  startOrdersPolling() {
    this.ordersPollingSub = interval(5000)
      .pipe(
        switchMap(() =>
          this.orderService.getMyOrders({
            page: this.page,
            limit: this.limit,
            sortField: this.sortField,
            sortOrder: this.sortOrder,
            name: this.filters.productName,
            quantity: this.filters.quantity,
          })
        )
      )
      .subscribe((res: any) => {
        this.orders = res.orders;
        this.total = res.total;
      });
  }

  ngOnDestroy() {
    this.ordersPollingSub?.unsubscribe();
  }

  openOrderDialog() {
    const dialogRef = this.dialog.open(OrderDialog, {
      width: '400px',
      data: { products: this.products },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.orderService.createOrder(result).subscribe({
          next: () => {
            this.loadOrders();
            this.toastr.success('Order created successfully!', '', {
              toastClass: 'ngx-toastr success-toast',
              positionClass: 'toast-bottom-right',
            });
          },
          error: () => {
            this.toastr.error('Failed to create order', '', {
              toastClass: 'ngx-toastr error-toast',
              positionClass: 'toast-bottom-right',
            });
          },
        });
      }
    });
  }
}
