import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Order, Address, OrderStatus } from '../models/order.model';
import { Cart } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private orders: Order[] = [];
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  orders$ = this.ordersSubject.asObservable();

  placeOrder(
    cart: Cart,
    billing: Address,
    shipping: Address,
    paymentMethod: string,
  ): Order {
    const order: Order = {
      id: this.generateId(),
      number: this.generateOrderNumber(),
      status: 'processing' as OrderStatus,
      items: [...cart.items],
      billing,
      shipping,
      subtotal: cart.subtotal,
      discount: cart.discount,
      shippingCost: cart.shippingCost,
      tax: parseFloat((cart.total * 0.1).toFixed(2)),
      total: cart.total,
      paymentMethod,
      couponCode: cart.coupon?.code,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.orders.unshift(order);
    this.ordersSubject.next([...this.orders]);
    return order;
  }

  getOrders(): Order[] {
    return [...this.orders];
  }

  getOrderById(id: string): Order | undefined {
    return this.orders.find((o) => o.id === id);
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  private generateOrderNumber(): string {
    return '#' + (10000 + Math.floor(Math.random() * 90000));
  }
}
