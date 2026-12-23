import { Routes } from '@angular/router';
import { ProductsComponent } from './pages/products/products.component';
import { MyOrdersComponent } from './pages/my-orders/my-orders.component';
import { CartComponent } from './pages/cart/cart.component';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductsComponent },
  {path:'cart',component:CartComponent},
  { path: 'my-orders', component: MyOrdersComponent },
];
