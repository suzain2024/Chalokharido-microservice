import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
items:string[]=[];
addToCart(product:string)
{
  if(!this.items.includes(product))
  {
    this.items.push(product);
  console.log(this.items);}
  else
    console.log("already in cart")
}
removeFromCart(product:string)
{
   this.items=this.items.filter(p=> p!==product);
   console.log(this.items);

}
}
