import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartSubject = new BehaviorSubject<any[]>([]);

  cart$ = this.cartSubject.asObservable();

  constructor() {
    const savedCart = localStorage.getItem('cart');

    if (savedCart) {
      this.cartSubject.next(JSON.parse(savedCart));
    }
  }

  addToCart(product: any) {
    const current = this.cartSubject.value;

    const updatedCart = [...current, product];

    this.cartSubject.next(updatedCart);

    localStorage.setItem('cart', JSON.stringify(updatedCart));
  }

  removeFromCart(id: number) {
    const updatedCart = this.cartSubject.value.filter((item) => item.id !== id);

    this.cartSubject.next(updatedCart);

    localStorage.setItem('cart', JSON.stringify(updatedCart));
  }
}
