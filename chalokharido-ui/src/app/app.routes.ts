import { Routes } from '@angular/router';
import { ProductsComponent } from './pages/products/products.component';
import { MyOrdersComponent } from './pages/my-orders/my-orders.component';
import { CartComponent } from './pages/cart/cart.component';
import { LoginComponent } from './pages/login/login.component';
export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductsComponent },
  {path:'cart',component:CartComponent},
  {path:'login',component:LoginComponent},
  { path: 'my-orders', component: MyOrdersComponent },
];
