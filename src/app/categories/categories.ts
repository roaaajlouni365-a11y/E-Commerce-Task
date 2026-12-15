import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories {

  productService = inject(ProductService);

  categories = signal<string[]>([]);

  ngOnInit() {
    this.loadCategories();
  }

 loadCategories() {
  this.productService.getProducts().subscribe(data => {
    this.categories.set([...new Set(data.map(p => p.category))]);
  });
}

}