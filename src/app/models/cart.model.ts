import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  unitPrice: number;
}

export interface Cart {
  items: CartItem[];
  coupon?: Coupon;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder?: number;
}
