import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private ordersSubject = new BehaviorSubject<any[]>([
    { id: 1, customer: 'John', total: 1200, status: 'Pending' },
    { id: 2, customer: 'David', total: 2500, status: 'Shipped' },
    { id: 3, customer: 'Smith', total: 500, status: 'Delivered' },
  ]);

  orders$ = this.ordersSubject.asObservable();

  updateStatus(id: number, status: string) {
    const updated = this.ordersSubject.value.map((order) =>
      order.id === id
        ? {
            ...order,
            status,
          }
        : order,
    );

    this.ordersSubject.next(updated);
  }
}
