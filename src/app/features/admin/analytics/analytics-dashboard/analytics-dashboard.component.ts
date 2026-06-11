import { Component } from '@angular/core';

@Component({
  selector: 'app-analytics-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './analytics-dashboard.component.html',
  styleUrl: './analytics-dashboard.component.scss',
})
export class AnalyticsDashboardComponent {
  totalProducts = 30;

  totalOrders = 3;

  totalRevenue = 4200;
}
