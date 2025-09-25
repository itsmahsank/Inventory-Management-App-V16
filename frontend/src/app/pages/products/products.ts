import { Component } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProductDialog } from '../product-dialog/product-dialog';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatOptionModule } from '@angular/material/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatTableModule,
    MatDialogModule,
    FormsModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatOptionModule,
    MatButtonModule,
  ],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Products {
  products: any[] = [];
  total = 0;
   categories: string[] = []; 

  page = 1;
  limit = 5;
  limits = [5, 10, 20];

  sortField = 'name';
  sortOrder = 'asc';

  filters = { name: '', price: '', category: '' };

  constructor(
    private productService: ProductService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();  
  }

  loadProducts() {
    this.productService
      .getProducts({
        page: this.page,
        limit: this.limit,
        sortField: this.sortField,
        sortOrder: this.sortOrder,
        ...this.filters,
      })
      .subscribe((res) => {
        this.products = res.products;
        this.total = res.total;
      });
  }

  loadCategories() {
    this.productService.getCategories().subscribe((res: any) => {
      this.categories = res || [];
    });
  }
  
  changePage(newPage: number) {
    if (newPage < 1 || newPage > Math.ceil(this.total / this.limit)) return;
    this.page = newPage;
    this.loadProducts();
  }

  changeLimit(newLimit: number) {
    this.limit = newLimit;
    this.page = 1;
    this.loadProducts();
  }

  toggleSort(field: string) {
    if (this.sortField === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortOrder = 'asc';
    }
    this.loadProducts();
  }

  applyFilters() {
    this.page = 1;
    this.loadProducts();
  }

  openProductDialog(product: any = null) {
    const dialogRef = this.dialog.open(ProductDialog, {
      width: '400px',
      data: product,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.loadProducts();
    });
  }

  deleteProduct(id: string) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '360px',
      data: {
        title: 'Delete Product',
        message: 'Are you sure you want to delete this product? This action cannot be undone.',
        confirmText: 'Delete',
        cancelText: 'Cancel',
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.productService.deleteProduct(id).subscribe(() => {
          this.toastr.show('Deleted successfully', '', { toastClass: 'ngx-toastr error-toast' });
          this.loadProducts();
        });
      }
    });
  }

  get totalPages() {
    return Math.ceil(this.total / this.limit);
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
    console.log(`Current page: ${this.page}, Items per page: ${this.limit}`);
    this.loadProducts();
  }

  resetFilters() {
    this.filters = { name: '', price: '', category: '' };
    this.page = 1;
    this.limit = 5;
    this.sortField = 'name';
    this.sortOrder = 'asc';
    this.loadProducts();
  }
}
