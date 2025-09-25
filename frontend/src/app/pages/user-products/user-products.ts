import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';

@Component({
  selector: 'app-user-products',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    FormsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatIcon,
    MatOptionModule,
    MatIconModule,
    CurrencyPipe,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './user-products.html',
  styleUrls: ['./user-products.css'],
})
export class UserProducts implements OnInit {
  products: any[] = [];
  total = 0;
  categories: string[] = [];
  Math = Math;

  page = 1;
  limit = 5;
  limitOptions = [5, 10, 20];

  filters = {
    name: '',
    price: '',
    category: '',
  };

  sortField = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(private productService: ProductService) {}

ngOnInit() {
  this.loadProducts();
  this.loadCategories();
}

loadCategories() {
  this.productService.getCategories().subscribe((res: string[]) => {
    this.categories = res || [];
  });
}

  loadProducts() {
    const params = {
      page: this.page,
      limit: this.limit,
      sortField: this.sortField,
      sortOrder: this.sortOrder,
      ...this.filters,
    };

    this.productService.getProducts(params).subscribe((res: any) => {
      this.products = res.products || [];
      this.total = res.total || 0;
    });
  }

  applyFilters() {
    this.page = 1;
    this.loadProducts();
  }

  resetFilters() {
    this.filters = { name: '', price: '', category: '' };
    this.page = 1;
    this.sortField = 'name';
    this.sortOrder = 'asc';
    this.loadProducts();
  }

  changePage(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
    console.log(`Current page: ${this.page}, Items per page: ${this.limit}`);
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
}
