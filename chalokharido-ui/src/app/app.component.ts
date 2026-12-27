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
  isLoggedIn = false;
  router=inject(Router);


 onSearch(text: string) {
  console.log(text);
this.router.navigate(['/products'],{queryParams:{q:text}});
}
}
