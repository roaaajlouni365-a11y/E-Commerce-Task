import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { map } from 'rxjs';

interface ApiProduct extends Product {
  type: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  http = inject(HttpClient);

  apiUrl = 'https://6b1837b4130972d84bdd260d.mockapi.io/categories';

  getProducts() {
    return this.http.get<ApiProduct[]>(this.apiUrl).pipe(
      map(categories => categories
        .filter(category => category.type === 'skincare'))
    );
  }

  getProductById(id: string) {
    return this.http.get<ApiProduct>(`${this.apiUrl}/${id}`);
  }

  getProductsByCategory(category: string) {
    return this.getProducts().pipe(
      map(products => products.filter(product => product.category === category))
    );
  }

}
