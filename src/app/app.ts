import { Component, computed, inject } from '@angular/core';
import { CartService } from './services/cart';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  cartService = inject(CartService);
  cartCount = computed(() => this.cartService.cartItems().reduce((total, item) => total + item.quantity, 0));

  title = 'E-Commerce';

}
