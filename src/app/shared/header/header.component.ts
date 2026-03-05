import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { ProductService } from '../../services/product.service';
import { Cart } from '../../models/cart.model';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  cart: Cart = { items: [], subtotal: 0, discount: 0, shippingCost: 0, total: 0 };
  wishlistCount = 0;
  isScrolled = false;
  mobileMenuOpen = false;
  searchOpen = false;
  searchQuery = '';
  searchResults: Product[] = [];
  miniCartOpen = false;

  navItems = [
    { label: 'Home',         path: '/' },
    { label: 'Shop',         path: '/shop' },
    { label: 'New Arrivals', path: '/shop', query: { category: 'new' } },
    { label: 'Sale',         path: '/shop', query: { category: 'sale' } },
    { label: 'About',        path: '/about' },
    { label: 'Contact',      path: '/contact' }
  ];

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(c => {
      this.cart = c;
      this.miniCartOpen = this.cartService.miniCartOpen;
    });
    this.wishlistService.wishlist$.subscribe(w => this.wishlistCount = w.length);
  }

  @HostListener('window:scroll')
  onScroll(): void { this.isScrolled = window.scrollY > 60; }

  toggleSearch(): void {
    this.searchOpen = !this.searchOpen;
    this.searchQuery = '';
    this.searchResults = [];
  }

  onSearchInput(): void {
    if (this.searchQuery.trim().length > 1) {
      this.searchResults = this.productService.searchProducts(this.searchQuery).slice(0, 5);
    } else {
      this.searchResults = [];
    }
  }

  goToProduct(slug: string): void {
    this.router.navigate(['/product', slug]);
    this.searchOpen = false;
    this.searchQuery = '';
    this.searchResults = [];
  }

  openMiniCart(): void  { this.cartService.openMiniCart(); this.miniCartOpen = true; }
  closeMiniCart(): void { this.cartService.closeMiniCart(); this.miniCartOpen = false; }

  removeFromCart(index: number): void { this.cartService.removeFromCart(index); }

  goToCheckout(): void { this.closeMiniCart(); this.router.navigate(['/checkout']); }

  toggleMobileMenu(): void { this.mobileMenuOpen = !this.mobileMenuOpen; }
  closeMobileMenu(): void  { this.mobileMenuOpen = false; }
}
