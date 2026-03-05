import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart!: Cart;
  couponCode = '';
  couponError = '';
  couponSuccess = '';
  shippingPostcode = '';

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(c => this.cart = c);
  }

  updateQty(index: number, qty: number): void { this.cartService.updateQuantity(index, qty); }
  removeItem(index: number): void { this.cartService.removeFromCart(index); }

  applyCoupon(): void {
    this.couponError = '';
    this.couponSuccess = '';
    if (!this.couponCode.trim()) return;
    const ok = this.cartService.applyCoupon(this.couponCode);
    if (ok) {
      this.couponSuccess = `Coupon "${this.couponCode.toUpperCase()}" applied!`;
    } else {
      this.couponError = 'Invalid coupon code or minimum order not met.';
    }
  }

  removeCoupon(): void {
    this.cartService.removeCoupon();
    this.couponCode = '';
    this.couponSuccess = '';
  }
}
