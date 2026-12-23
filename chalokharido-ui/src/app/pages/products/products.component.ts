import { Component,inject  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-products',
  template: ` <p>Results for: {{ searchText }}</p>
  <h2>Products</h2>
  @for(p of filteredProducts;track p)
  {
    <p>{{p}}</p>
  }`
  
  ,
})
export class ProductsComponent {
  router=inject(ActivatedRoute);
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
