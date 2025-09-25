import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { ProductService } from '../../services/product-service';
import { OrderService } from '../../services/order-service';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-order-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
  ],
  templateUrl: './order-dialog.html',
  styleUrls: ['./order-dialog.css'],
})
export class OrderDialog {
  orderForm: FormGroup;
  products: any[] = [];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private orderService: OrderService,
    private authService: AuthService,
    private dialogRef: MatDialogRef<OrderDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.orderForm = this.fb.group({
      product: [''],
      quantity: [1],
    });
  }

  ngOnInit() {
    if (this.data && Array.isArray(this.data.products)) {
      this.products = this.data.products;
    }

    this.productService
      .getProducts({ page: 1, limit: 1000, sortField: 'name', sortOrder: 'asc' })
      .subscribe((res: any) => {
        const all = Array.isArray(res) ? res : res?.products ?? [];
        if (all && all.length) {
          this.products = all;
        }
      });
  }

  submit() {
    const formData = this.orderForm.value;
    const payload = {
      products: [{ product: formData.product, quantity: formData.quantity }],
    };

    this.orderService.createOrder(payload).subscribe({
      next: () => {
        this.authService.showSuccess('Order created successfully');
        this.dialogRef.close(true);
      },
      error: () => {
        this.authService.showError('Failed to create order');
      },
    });
  }

  cancel() {
    this.dialogRef.close();
  }
}
