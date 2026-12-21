import { Routes } from '@angular/router';
import { ProductsComponent } from './pages/products/products.component';
import { MyOrdersComponent } from './pages/my-orders/my-orders.component';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductsComponent },
  { path: 'my-orders', component: MyOrdersComponent },
];
