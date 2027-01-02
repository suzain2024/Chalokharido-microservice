import { Component,inject } from '@angular/core';
import { Router,RouterLink, RouterOutlet } from '@angular/router';
import { CartComponent } from './pages/cart/cart.component';
import { ProductsComponent } from './pages/products/products.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  router=inject(Router);
isLoggedIn(){
 if(localStorage.getItem('token'))
 {
  return true;

 }
 else
  return false;
}
logout()
{
  localStorage.removeItem('token')
  this.router.navigate(['/login']);
}
 onSearch(text: string) {
  console.log(text);
this.router.navigate(['/products'],{queryParams:{q:text}});
}
}
