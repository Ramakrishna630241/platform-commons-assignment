import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss',
})
export class CatalogueComponent implements OnInit {
  auth = inject(AuthService);
  router = inject(Router);
  cartService = inject(CartService);
  productService = inject(ProductService);

  products: any[] = [];

  ngOnInit(): void {
    this.productService.getProducts().subscribe((res: any) => {
      this.products = res.products;
    });
  }

  logout() {
    this.auth.logout();

    this.router.navigate(['/login']);
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);

    alert('Added To Cart');
  }
}
