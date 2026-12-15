import { Component, inject, signal } from '@angular/core';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-checkout',
  standalone: false,
  styleUrl: './checkout.css',
  templateUrl: './checkout.html'
})
export class Checkout {

  cartService = inject(CartService);

  cartItems = this.cartService.cartItems;

  customerName = '';
  email = '';
  phone = '';
  address = '';
  jopaccSelected = false;

  orderSuccess = signal(false);

  placeOrder() {

    if (this.cartItems().length === 0 || !this.jopaccSelected) return;

    this.orderSuccess.set(true);

    this.cartService.clearCart();

  }

}
