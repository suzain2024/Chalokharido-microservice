import { Component,inject  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
@Component({
  selector: 'app-products',
  template: ` <p>Results for: {{ searchText }}</p>
  <h2>Products</h2>
  @for(p of filteredProducts;track p)
  {
    <p>{{p}}</p>
   <button (click)="cartService.addToCart(p)">Add to Cart </button>
  }`
  
  ,
})
export class ProductsComponent {
  router=inject(ActivatedRoute);
  cartService=inject(CartService);
   searchText='';
   products=['clothes','shoes','watch','cosmetics','bags']
   filteredProducts:string[]=[];
  constructor(){
  this.router.queryParams.subscribe(params=>{
     this.searchText=params['q'];
     console.log('searchText hai:', this.searchText);
     if(this.searchText === undefined) {
   this.filteredProducts= this.products;
} else {
     this.filteredProducts=this.products.filter(p=>p.toLowerCase().includes(this.searchText.toLowerCase()))
}
      
   
  });
   
}
  
}
