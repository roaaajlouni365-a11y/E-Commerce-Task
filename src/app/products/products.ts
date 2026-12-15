import { Component, computed, inject, signal } from '@angular/core';
import { ProductService } from '../services/product';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  productService = inject(ProductService);
  cartService = inject(CartService);
  route = inject(ActivatedRoute);

  products = signal<Product[]>([]);
  colors = computed(() => [...new Set(this.products().map(product => product.color))]);

  searchName = '';
  selectedColor = '';
  selectedCategory = '';
  minPrice = 0;
  maxPrice = 10000;
  availableOnly = false;
  discountOnly = false;
  sortType = '';

  ngOnInit() {

    this.route.queryParamMap.subscribe(params => {
      this.selectedCategory = params.get('category') || '';
    });

    this.productService.getProducts().subscribe(data => {
      this.products.set(data);
    });

  }

  searchProducts() {

    let result = this.products().filter(p =>
      p.name.toLowerCase().includes(this.searchName.toLowerCase()) &&
      (!this.selectedColor || p.color === this.selectedColor) &&
      (!this.selectedCategory || p.category === this.selectedCategory) &&  p.price >= this.minPrice &&  p.price <= this.maxPrice &&
      (!this.availableOnly || p.available) &&   (!this.discountOnly || p.discountPercent > 0)  );

    if (this.sortType === 'asc')
      result.sort((a, b) => a.price - b.price);

    if (this.sortType === 'desc')
      result.sort((a, b) => b.price - a.price);

    return result;

  }

}
