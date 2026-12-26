import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [],
  template:`<h2>My Cart </h2> 
  @for(p of cartService.items;track p)
{
  <p>{{p}}</p>
  <button (click)=cartService.removeFromCart(p)>Remove from Cart</button>
  } `,
  styleUrl: './cart.component.css'
})


export class CartComponent {
cartService=inject(CartService);

}
