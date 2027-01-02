import { Component,inject  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
@Component({
  selector: 'app-products',
  template: ` <p>Results for: {{ searchText }}</p>
  <h2>Products</h2>
  @for(p of filteredProducts;track p.id)
  {
    <p>{{p.name}} - ₹{{ p.price }}</p>
   <button (click)="cartService.addToCart(p.name)">Add to Cart </button>
  }`
  
  ,
})
export class ProductsComponent {
  router=inject(ActivatedRoute);
  productService=inject(ProductService);
  cartService=inject(CartService);
   searchText='';
   products:Product[]=[]
   filteredProducts:Product[]=[];
   
  constructor(){

this.productService.getProducts().subscribe({
  next:res=>{
this.products=res;
this.applyFilter();
  }
  ,
  error:err=>console.log(err)
});


  this.router.queryParams.subscribe(params=>{
     this.searchText=params['q'];
    
     this.applyFilter();
     
      
   
  });
   
}
  applyFilter()
   {
    if(this.searchText === undefined) {
   this.filteredProducts= this.products;
} else {
     this.filteredProducts=this.products.filter(p=>p.name.toLowerCase().includes(this.searchText.toLowerCase()))
}
    
   }
}
