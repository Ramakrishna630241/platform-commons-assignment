import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../../core/services/product.service';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);

  products: any[] = [];

  filteredProducts: any[] = [];

  searchTerm = '';

  selectedCategory = '';

  currentPage = 1;

  itemsPerPage = 10;
  router = inject(Router);

  ngOnInit(): void {
    this.productService.loadProducts();

    this.productService.products$.subscribe((products) => {
      this.products = products;

      this.filteredProducts = [...products];
    });
  }

  filterProducts() {
    this.filteredProducts = this.products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase());

      const matchesCategory =
        !this.selectedCategory || product.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  sortProducts(field: string) {
    this.filteredProducts.sort((a, b) => {
      if (a[field] > b[field]) {
        return 1;
      }

      if (a[field] < b[field]) {
        return -1;
      }

      return 0;
    });
  }

  get paginatedProducts() {
    const start = (this.currentPage - 1) * this.itemsPerPage;

    return this.filteredProducts.slice(start, start + this.itemsPerPage);
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    this.currentPage++;
  }
  editProduct(product: any) {
    localStorage.setItem('editProduct', JSON.stringify(product));

    this.router.navigate(['/admin/edit-product']);
  }
  deleteProduct(productId: number) {
    const confirmed = confirm('Are you sure you want to delete this product?');

    if (!confirmed) {
      return;
    }

    this.productService.deleteProduct(productId);
  }
}
