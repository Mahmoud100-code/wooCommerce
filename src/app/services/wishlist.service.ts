import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private items: Product[] = [];
  private wishlistSubject = new BehaviorSubject<Product[]>([]);
  wishlist$ = this.wishlistSubject.asObservable();

  toggle(product: Product): void {
    const idx = this.items.findIndex((p) => p.id === product.id);
    if (idx >= 0) {
      this.items.splice(idx, 1);
    } else {
      this.items.push(product);
    }
    this.wishlistSubject.next([...this.items]);
  }

  isWishlisted(productId: string): boolean {
    return this.items.some((p) => p.id === productId);
  }

  remove(productId: string): void {
    this.items = this.items.filter((p) => p.id !== productId);
    this.wishlistSubject.next([...this.items]);
  }

  getCount(): number {
    return this.items.length;
  }
}
