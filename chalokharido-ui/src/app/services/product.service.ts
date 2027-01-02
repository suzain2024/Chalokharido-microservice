import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';
import { inject, Injectable } from '@angular/core';

@Injectable({
  
  providedIn: 'root'
})
export class ProductService {
http=inject(HttpClient);
  getProducts()
  {
    return this.http.get<Product[]>('/api/product/get');
  }
}
