import { Component, OnInit } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss']
})
export class WishlistComponent implements OnInit {
  wishlist: Product[] = [];

  constructor(private wishlistService: WishlistService, private cartService: CartService) {}

  ngOnInit(): void { this.wishlistService.wishlist$.subscribe(w => this.wishlist = w); }

  remove(product: Product): void { this.wishlistService.remove(product.id); }

  moveToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    this.wishlistService.remove(product.id);
  }
}
