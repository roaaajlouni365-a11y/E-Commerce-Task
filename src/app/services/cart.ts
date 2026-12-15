import { Injectable, signal } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems = signal<CartItem[]>([]);

  addToCart(product: Product) {

    let item = this.cartItems().find(i => i.product.id === product.id);

    if (item) {  this.increaseQuantity(product.id); }

     else  {  this.cartItems.set([...this.cartItems(), { product, quantity: 1 }]); }

  }

  increaseQuantity(id: string) {

    this.cartItems.update(items => items.map(i =>i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i )); }

  decreaseQuantity(id: string) {

    this.cartItems.update(items => items.map(i =>   i.product.id === id && i.quantity > 1 ? { ...i, quantity: i.quantity - 1 } : i  ));

  }

  removeFromCart(id: string) {  this.cartItems.update(items => items.filter(i => i.product.id !== id));

  }

  getUnitPrice(product: Product) {
    return Math.round(product.price * (1 - product.discountPercent / 100) * 100) / 100;
  }

  getItemTotal(item: CartItem) {
    return Math.round(this.getUnitPrice(item.product) * item.quantity * 100) / 100;
  }

  getTotal() {
    return Math.round(this.cartItems().reduce((total, item) => total + this.getItemTotal(item), 0) * 100) / 100;
  }

  clearCart() {  this.cartItems.set([]);  }

}
