import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: 'login',
    component: LoginComponent,
  },

  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./features/admin/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
  },

  {
    path: 'shop',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/shop/catalogue/catalogue.component').then(
        (m) => m.CatalogueComponent,
      ),
  },
  {
    path: 'admin/products',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./features/admin/products/product-list/product-list.component').then(
        (m) => m.ProductListComponent,
      ),
  },
  {
    path: 'admin/add-product',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./features/admin/products/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
  },
  {
    path: 'admin/edit-product',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./features/admin/products/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
  },
  {
    path: 'admin/orders',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./features/admin/orders/order-list/order-list.component').then(
        (m) => m.OrderListComponent,
      ),
  },
  {
    path: 'admin/analytics',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./features/admin/analytics/analytics-dashboard/analytics-dashboard.component').then(
        (m) => m.AnalyticsDashboardComponent,
      ),
  },
  {
    path: 'cart',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/shop/cart/cart.component').then(
        (m) => m.CartComponent,
      ),
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/shop/checkout/checkout.component').then(
        (m) => m.CheckoutComponent,
      ),
  },
];
