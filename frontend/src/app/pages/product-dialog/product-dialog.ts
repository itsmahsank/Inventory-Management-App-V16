import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../services/product-service';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './product-dialog.html',
  styleUrls: ['./product-dialog.css'],
})
export class ProductDialog {
  productForm: FormGroup;
  isEdit = false;
  categories: string[] = [];


  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private toastr: ToastrService,
    private dialogRef: MatDialogRef<ProductDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.productForm = this.fb.group({
      name: [''],
      price: [''],
      stock: [''],
      category: [''],
    });

    if (data) {
      this.isEdit = true;
      this.productForm.patchValue(data);
    }
  }

 ngOnInit() {
  this.productService.getCategories().subscribe((res) => {
    this.categories = res;
  });
}

  submit() {
    const formData = {
      ...this.productForm.value,
      price: Number(this.productForm.value.price),
      stock: Number(this.productForm.value.stock),
    };

    if (this.isEdit) {
      this.productService.updateProduct(this.data._id, formData).subscribe({
        next: () => {
          this.toastr.show('Updated succesfully', '', { toastClass: 'ngx-toastr success-toast' });
          this.dialogRef.close(true);
        },
      });
    } else {
      this.productService.createProduct(formData).subscribe({
        next: () => {
          this.toastr.show('Product added succesfully', '', {
            toastClass: 'ngx-toastr success-toast',
          });
          this.dialogRef.close(true);
        },
      });
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
