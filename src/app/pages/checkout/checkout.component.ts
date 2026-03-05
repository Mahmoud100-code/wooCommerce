import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { Cart } from '../../models/cart.model';
import { Address } from '../../models/order.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  cart!: Cart;
  step = 1; // 1=information, 2=shipping, 3=payment
  sameAddress = true;
  paymentMethod = 'card';
  isPlacing = false;

  billing: Address = { firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zip: '', country: 'US' };
  shipping: Address = { firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zip: '', country: 'US' };

  countries = ['US', 'CA', 'GB', 'AU', 'DE', 'FR', 'JP', 'IN'];

  constructor(private cartService: CartService, private orderService: OrderService, private router: Router) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(c => this.cart = c);
  }

  nextStep(): void {
    if (this.step < 3) this.step++;
    if (this.sameAddress) this.shipping = { ...this.billing };
  }
  prevStep(): void { if (this.step > 1) this.step--; }

  placeOrder(): void {
    this.isPlacing = true;
    const shippingAddr = this.sameAddress ? this.billing : this.shipping;
    setTimeout(() => {
      const order = this.orderService.placeOrder(this.cart, this.billing, shippingAddr, this.paymentMethod);
      this.cartService.clearCart();
      this.router.navigate(['/order-confirmation', order.id]);
    }, 1200);
  }
}
