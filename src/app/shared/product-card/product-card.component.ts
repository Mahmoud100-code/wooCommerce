import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  addedToCart = false;

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private productService: ProductService,
    private router: Router
  ) {}

  get isWishlisted(): boolean { return this.wishlistService.isWishlisted(this.product.id); }
  get effectivePrice(): number { return this.productService.getEffectivePrice(this.product); }
  get discountPercent(): number { return this.productService.getDiscountPercent(this.product); }
  get stars(): number[] { return Array.from({ length: 5 }, (_, i) => i); }

  toggleWishlist(e: Event): void {
    e.stopPropagation();
    this.wishlistService.toggle(this.product);
  }

  quickAddToCart(e: Event): void {
    e.stopPropagation();
    this.cartService.addToCart(this.product, 1);
    this.addedToCart = true;
    setTimeout(() => this.addedToCart = false, 1800);
  }

  goToProduct(): void {
    this.router.navigate(['/product', this.product.slug]);
  }
}
