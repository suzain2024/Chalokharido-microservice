import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
items:string[]=[];
addToCart(product:string)
{
  this.items.push(product);
  console.log(this.items);
}
}
