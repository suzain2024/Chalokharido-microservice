import { Component,inject  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-products',
  template: ` <p>Results for: {{ searchText }}</p>
  <h2>Products</h2>
  @for(p of products;track p)
  {
    <p>{{p}}</p>
  }`
  
  ,
})
export class ProductsComponent {
  router=inject(ActivatedRoute);
   searchText='';
   products=['clothes','shoes','watch','cosmetics','bags']
  constructor(){
  this.router.queryParams.subscribe(params=>{
    this.searchText=params['q'];
  });
   
}
  
}
