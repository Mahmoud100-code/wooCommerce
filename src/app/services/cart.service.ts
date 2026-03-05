import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart, CartItem, Coupon } from '../models/cart.model';
import { Product } from '../models/product.model';

const COUPONS: Coupon[] = [
  { code: 'WELCOME10', type: 'percentage', value: 10 },
  { code: 'SAVE20', type: 'percentage', value: 20, minOrder: 100 },
  { code: 'FLAT15', type: 'fixed', value: 15, minOrder: 50 },
];

const FREE_SHIPPING_THRESHOLD = 75;
const FLAT_SHIPPING = 5.99;

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>(this.buildCart([]));
  cart$ = this.cartSubject.asObservable();

  private items: CartItem[] = [];
  private appliedCoupon?: Coupon;
  miniCartOpen = false;

  addToCart(
    product: Product,
    qty: number = 1,
    color?: string,
    size?: string,
  ): void {
    const existing = this.items.find(
      (i) =>
        i.product.id === product.id &&
        i.selectedColor === color &&
        i.selectedSize === size,
    );
    if (existing) {
      existing.quantity = Math.min(existing.quantity + qty, 10);
    } else {
      this.items.push({
        product,
        quantity: qty,
        selectedColor: color,
        selectedSize: size,
        unitPrice: product.salePrice ?? product.price,
      });
    }
    this.emit();
    this.openMiniCart();
  }

  removeFromCart(index: number): void {
    this.items.splice(index, 1);
    this.emit();
  }

  updateQuantity(index: number, qty: number): void {
    if (qty < 1) {
      this.removeFromCart(index);
      return;
    }
    this.items[index].quantity = Math.min(qty, 10);
    this.emit();
  }

  clearCart(): void {
    this.items = [];
    this.appliedCoupon = undefined;
    this.emit();
  }

  applyCoupon(code: string): boolean {
    const coupon = COUPONS.find((c) => c.code === code.toUpperCase());
    if (!coupon) return false;
    const sub = this.getSubtotal();
    if (coupon.minOrder && sub < coupon.minOrder) return false;
    this.appliedCoupon = coupon;
    this.emit();
    return true;
  }

  removeCoupon(): void {
    this.appliedCoupon = undefined;
    this.emit();
  }

  openMiniCart(): void {
    this.miniCartOpen = true;
  }
  closeMiniCart(): void {
    this.miniCartOpen = false;
  }

  getItemCount(): number {
    return this.items.reduce((s, i) => s + i.quantity, 0);
  }
  getSubtotal(): number {
    return this.items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  }

  private buildCart(items: CartItem[], coupon?: Coupon): Cart {
    const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    let discount = 0;
    if (coupon) {
      discount =
        coupon.type === 'percentage'
          ? (subtotal * coupon.value) / 100
          : coupon.value;
    }
    const shippingCost =
      subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
    const total = subtotal - discount + shippingCost;
    return { items, coupon, subtotal, discount, shippingCost, total };
  }

  private emit(): void {
    this.cartSubject.next(this.buildCart([...this.items], this.appliedCoupon));
  }
}
