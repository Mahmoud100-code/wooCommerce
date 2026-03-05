import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { Product } from '../../models/product.model';
import { Review } from '../../models/review.model';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
})
export class ProductDetailComponent implements OnInit {
  product!: Product;
  relatedProducts: Product[] = [];
  reviews: Review[] = [];
  selectedImage = 0;
  selectedColor = '';
  selectedSize = '';
  quantity = 1;
  activeTab = 'description';
  addedToCart = false;
  stars = Array(5).fill(0);

  tabs = ['description', 'specifications', 'reviews', 'shipping'];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const p = this.productService.getProductBySlug(params['slug']);
      if (p) {
        this.product = p;
        this.selectedColor = p.colors?.[0] ?? '';
        this.selectedSize = p.sizes?.[0] ?? '';
        this.selectedImage = 0;
        this.quantity = 1;
        this.relatedProducts = this.productService.getRelatedProducts(p.id);
        this.reviews = this.productService.getReviews(p.id);
      }
    });
  }

  get effectivePrice(): number {
    return this.productService.getEffectivePrice(this.product);
  }
  get discountPercent(): number {
    return this.productService.getDiscountPercent(this.product);
  }
  get isWishlisted(): boolean {
    return this.wishlistService.isWishlisted(this.product.id);
  }
  get specEntries(): { key: string; value: string }[] {
    return Object.entries(this.product.specifications ?? {}).map(
      ([key, value]) => ({ key, value }),
    );
  }

  selectImage(i: number): void {
    this.selectedImage = i;
  }
  selectColor(color: string): void {
    this.selectedColor = color;
  }
  selectSize(size: string): void {
    this.selectedSize = size;
  }
  changeQty(delta: number): void {
    this.quantity = Math.max(1, Math.min(this.quantity + delta, 10));
  }
  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  addToCart(): void {
    this.cartService.addToCart(
      this.product,
      this.quantity,
      this.selectedColor,
      this.selectedSize,
    );
    this.addedToCart = true;
    setTimeout(() => (this.addedToCart = false), 2000);
  }

  toggleWishlist(): void {
    this.wishlistService.toggle(this.product);
  }

  ratingStars(rating: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
  }
}
