import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss'],
})
export class ShopComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  activeCategory = 'all';
  sortBy = 'default';
  priceMin = 0;
  priceMax = 300;
  showFilters = false;

  categories = [
    { id: 'all', label: 'All Products' },
    { id: 'men', label: "Men's" },
    { id: 'women', label: "Women's" },
    { id: 'accessories', label: 'Accessories' },
    { id: 'sale', label: 'Sale' },
    { id: 'new', label: 'New In' },
  ];

  sortOptions = [
    { value: 'default', label: 'Default Sorting' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'newest', label: 'Newest First' },
  ];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.allProducts = this.productService.getProducts();
    this.route.queryParams.subscribe((params) => {
      if (params['category']) {
        this.activeCategory = params['category'];
      }
      this.applyFilters();
    });
  }

  setCategory(id: string): void {
    this.activeCategory = id;
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.allProducts];

    if (this.activeCategory !== 'all') {
      if (this.activeCategory === 'sale') {
        result = result.filter((p) => !!p.salePrice);
      } else if (this.activeCategory === 'new') {
        result = result.filter((p) => p.isNew);
      } else {
        result = result.filter(
          (p) => p.category.toLowerCase() === this.activeCategory.toLowerCase(),
        );
      }
    }

    result = result.filter((p) => {
      const price = p.salePrice ?? p.price;
      return price >= this.priceMin && price <= this.priceMax;
    });

    switch (this.sortBy) {
      case 'price-asc':
        result.sort(
          (a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price),
        );
        break;
      case 'price-desc':
        result.sort(
          (a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price),
        );
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    this.filteredProducts = result;
  }

  onPriceChange(): void {
    this.applyFilters();
  }
  onSortChange(): void {
    this.applyFilters();
  }
  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }
}
