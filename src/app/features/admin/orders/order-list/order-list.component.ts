import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../../../core/services/order.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss',
})
export class OrderListComponent implements OnInit {
  orderService = inject(OrderService);

  orders: any[] = [];

  ngOnInit(): void {
    this.orderService.orders$.subscribe((data) => {
      this.orders = data;
    });
  }

  changeStatus(id: number, event: Event) {
    const status = (event.target as HTMLSelectElement).value;

    this.orderService.updateStatus(id, status);
  }
}
