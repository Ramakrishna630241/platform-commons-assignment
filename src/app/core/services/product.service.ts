import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private productsSubject = new BehaviorSubject<any[]>([]);

  getProducts(): Observable<any> {
    return this.http.get('https://dummyjson.com/products');
  }
  products$ = this.productsSubject.asObservable();

  loadProducts() {
    if (this.productsSubject.value.length > 0) {
      return;
    }

    this.http.get<any>('https://dummyjson.com/products').subscribe((res) => {
      this.productsSubject.next(res.products);
    });
  }

  addProduct(product: any) {
    const current = this.productsSubject.value;

    this.productsSubject.next([
      ...current,
      {
        id: Date.now(),
        ...product,
      },
    ]);
  }
  updateProduct(updatedProduct: any) {
    const products = this.productsSubject.value;

    const updatedProducts = products.map((product) =>
      product.id === updatedProduct.id ? updatedProduct : product,
    );

    this.productsSubject.next(updatedProducts);
  }
  deleteProduct(productId: number) {
    const products = this.productsSubject.value;

    const updatedProducts = products.filter(
      (product) => product.id !== productId,
    );

    this.productsSubject.next(updatedProducts);
  }
}
