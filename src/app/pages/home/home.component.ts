import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  bestSellers: Product[] = [];
  categories: Category[] = [];

  reviews = [
    { author: 'Sarah M.', location: 'New York, USA', rating: 5, title: 'Best online shopping experience', body: 'The quality is incredible and shipping was super fast. Will definitely be a repeat customer!', product: 'Classic White T-Shirt' },
    { author: 'James R.', location: 'London, UK',    rating: 5, title: 'Outstanding quality', body: 'I was skeptical buying clothes online but the fit is perfect and material feels premium.', product: 'Slim Fit Chino Pants' },
    { author: 'Priya K.', location: 'Toronto, CA',   rating: 5, title: 'Love everything about it', body: 'The floral dress is exactly as shown. Packaging was beautiful and arrived in 3 days.', product: 'Floral Summer Dress' },
    { author: 'Tom W.', location: 'Sydney, AU',      rating: 4, title: 'Great products, fast delivery', body: 'Really happy with my hoodie. Perfect weight for layering. The sizing guide was spot on.', product: 'Oversized Fleece Hoodie' }
  ];

  heroSlides = [
    { eyebrow: 'New Collection', heading: 'Summer Essentials', sub: 'Fresh styles for the season. Explore our latest arrivals.', cta: 'Shop Now', ctaLink: '/shop', bg: '#1a1a2e' },
    { eyebrow: 'Up to 50% Off', heading: 'Season Sale', sub: 'Limited time offers on selected items across all categories.', cta: 'Shop Sale', ctaLink: '/shop', bg: '#e94560' },
    { eyebrow: 'Premium Quality', heading: 'Everyday Essentials', sub: 'Timeless pieces crafted for the way you live.', cta: 'Explore', ctaLink: '/shop', bg: '#16213e' }
  ];
  currentSlide = 0;
  stars = Array(5).fill(0);

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.featuredProducts = this.productService.getFeaturedProducts().slice(0, 8);
    this.bestSellers = this.productService.getBestSellers().slice(0, 4);
    this.categories = this.productService.getCategories();
  }

  prevSlide(): void { this.currentSlide = (this.currentSlide - 1 + this.heroSlides.length) % this.heroSlides.length; }
  nextSlide(): void { this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length; }
  goToSlide(i: number): void { this.currentSlide = i; }
}
