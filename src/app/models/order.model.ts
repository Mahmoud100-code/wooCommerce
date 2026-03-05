import { CartItem } from './cart.model';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Address {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  items: CartItem[];
  billing: Address;
  shipping: Address;
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  paymentMethod: string;
  couponCode?: string;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}
