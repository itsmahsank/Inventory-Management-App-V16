import { Component, OnDestroy } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { OrderService } from '../../services/order-service';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatDialogModule } from '@angular/material/dialog';
import { OrderDialog } from '../order-dialog/order-dialog';
import { Subscription, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-dashbord',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatTableModule],
  templateUrl: './user-dashbord.html',
  styleUrls: ['./user-dashbord.css'],
})
export class UserDashbord implements OnDestroy {
  products: any[] = [];
  orders: any[] = [];
  private ordersPollingSub?: Subscription;

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.loadOrders();
    this.startOrdersPolling();
  }

  loadProducts() {
    this.productService
      .getProducts({ page: 1, limit: 1000, sortField: 'name', sortOrder: 'asc' })
      .subscribe((res: any) => {
        this.products = Array.isArray(res) ? res : res?.products ?? [];
      });
  }

  loadOrders() {
    this.orderService.getMyOrders().subscribe((res: any) => {
      this.orders = Array.isArray(res) ? res : res?.orders ?? [];
    });
  }

  startOrdersPolling() {
    this.ordersPollingSub = interval(5000)
      .pipe(switchMap(() => this.orderService.getMyOrders()))
      .subscribe((res: any) => {
        this.orders = Array.isArray(res) ? res : res?.orders ?? [];
      });
  }

  ngOnDestroy() {
    if (this.ordersPollingSub) {
      this.ordersPollingSub.unsubscribe();
    }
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
