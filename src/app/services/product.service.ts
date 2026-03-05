import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Category } from '../models/category.model';
import { Review } from '../models/review.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: '1',
      slug: 'classic-white-tee',
      name: 'Classic White T-Shirt',
      brand: 'Urbanwear',
      category: 'Men',
      subCategory: 'T-Shirts',
      tags: ['cotton', 'basics', 'new'],
      description:
        'A wardrobe essential crafted from 100% organic cotton. Breathable, soft, and built to last through endless washes. The perfect blank canvas for any outfit.',
      shortDescription:
        '100% organic cotton • Regular fit • Available in 6 colors',
      price: 29.99,
      salePrice: undefined,
      images: [
        'https://placehold.co/600x750/f5f5f5/333?text=White+Tee+Front',
        'https://placehold.co/600x750/f5f5f5/333?text=White+Tee+Back',
        'https://placehold.co/600x750/e8e8e8/333?text=White+Tee+Detail',
      ],
      rating: 4.7,
      reviewCount: 248,
      stock: 85,
      sku: 'URB-TEE-001',
      isFeatured: true,
      isBestSeller: true,
      isNew: false,
      colors: ['White', 'Black', 'Navy', 'Grey', 'Red', 'Green'],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      specifications: {
        Material: '100% Organic Cotton',
        Weight: '180 GSM',
        Fit: 'Regular',
        Care: 'Machine wash cold',
        Origin: 'Portugal',
        Certification: 'OEKO-TEX 100',
      },
      relatedIds: ['2', '3', '5'],
    },
    {
      id: '2',
      slug: 'slim-fit-chinos',
      name: 'Slim Fit Chino Pants',
      brand: 'Urbanwear',
      category: 'Men',
      subCategory: 'Trousers',
      tags: ['chinos', 'smart casual'],
      description:
        'Versatile chinos that transition effortlessly from office to weekend. Made with a cotton-elastane blend for comfort and stretch. Features four pockets and a zip fly.',
      shortDescription: 'Cotton-elastane blend • Slim fit • 4 colours',
      price: 79.99,
      salePrice: 59.99,
      images: [
        'https://placehold.co/600x750/c8b89a/fff?text=Chino+Front',
        'https://placehold.co/600x750/c8b89a/fff?text=Chino+Back',
        'https://placehold.co/600x750/a89070/fff?text=Chino+Detail',
      ],
      rating: 4.5,
      reviewCount: 134,
      stock: 42,
      sku: 'URB-CHN-002',
      isFeatured: true,
      isBestSeller: false,
      isNew: false,
      colors: ['Beige', 'Navy', 'Olive', 'Black'],
      sizes: ['28', '30', '32', '34', '36', '38'],
      specifications: {
        Material: '97% Cotton, 3% Elastane',
        Fit: 'Slim',
        Rise: 'Mid Rise',
        Closure: 'Zip Fly',
        Care: 'Machine wash 30°C',
        Origin: 'Turkey',
      },
      relatedIds: ['1', '4', '6'],
    },
    {
      id: '3',
      slug: 'floral-summer-dress',
      name: 'Floral Summer Dress',
      brand: 'BloomWear',
      category: 'Women',
      subCategory: 'Dresses',
      tags: ['summer', 'floral', 'new'],
      description:
        'A breezy midi dress featuring a vibrant floral print on lightweight viscose. Fitted at the waist with a flared skirt and adjustable straps.',
      shortDescription: 'Viscose blend • Midi length • Adjustable straps',
      price: 89.99,
      images: [
        'https://placehold.co/600x750/f9d5e5/333?text=Floral+Dress+Front',
        'https://placehold.co/600x750/f9d5e5/333?text=Floral+Dress+Side',
        'https://placehold.co/600x750/f7c5d8/333?text=Floral+Detail',
      ],
      rating: 4.8,
      reviewCount: 312,
      stock: 27,
      sku: 'BLM-DRS-003',
      isFeatured: true,
      isBestSeller: true,
      isNew: true,
      colors: ['Floral Pink', 'Floral Blue', 'Floral Yellow'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      specifications: {
        Material: '100% Viscose',
        Length: 'Midi (105cm)',
        Neckline: 'V-Neck',
        Sleeve: 'Sleeveless',
        Care: 'Hand wash cold',
        Origin: 'India',
      },
      relatedIds: ['5', '7', '8'],
    },
    {
      id: '4',
      slug: 'leather-crossbody-bag',
      name: 'Leather Crossbody Bag',
      brand: 'CraftLeather',
      category: 'Accessories',
      subCategory: 'Bags',
      tags: ['leather', 'accessories'],
      description:
        'Handcrafted from full-grain leather, this crossbody bag develops a beautiful patina with age. Features a main zip compartment, interior slip pocket, and adjustable strap.',
      shortDescription: 'Full-grain leather • Adjustable strap • 3 pockets',
      price: 149.99,
      salePrice: 119.99,
      images: [
        'https://placehold.co/600x750/8B6914/fff?text=Leather+Bag+Front',
        'https://placehold.co/600x750/8B6914/fff?text=Leather+Bag+Open',
        'https://placehold.co/600x750/6B4F14/fff?text=Leather+Detail',
      ],
      rating: 4.9,
      reviewCount: 87,
      stock: 15,
      sku: 'CRL-BAG-004',
      isFeatured: false,
      isBestSeller: true,
      isNew: false,
      colors: ['Tan', 'Black', 'Cognac'],
      specifications: {
        Material: 'Full-Grain Leather',
        Dimensions: '26 × 18 × 8 cm',
        Strap: 'Adjustable 60–110cm',
        Closure: 'YKK Zip',
        Lining: 'Cotton Canvas',
        Origin: 'Italy',
      },
      relatedIds: ['6', '9', '10'],
    },
    {
      id: '5',
      slug: 'oversized-hoodie',
      name: 'Oversized Fleece Hoodie',
      brand: 'Urbanwear',
      category: 'Men',
      subCategory: 'Hoodies',
      tags: ['cosy', 'fleece', 'bestseller'],
      description:
        'Ultra-soft fleece-lined hoodie with an oversized silhouette. Drop shoulders, kangaroo pocket, and a heavyweight feel that keeps you warm without the bulk.',
      shortDescription: '450 GSM fleece • Oversized fit • Kangaroo pocket',
      price: 69.99,
      images: [
        'https://placehold.co/600x750/2c2c54/fff?text=Hoodie+Front',
        'https://placehold.co/600x750/2c2c54/fff?text=Hoodie+Back',
        'https://placehold.co/600x750/1a1a3e/fff?text=Hoodie+Detail',
      ],
      rating: 4.6,
      reviewCount: 421,
      stock: 62,
      sku: 'URB-HDY-005',
      isFeatured: true,
      isBestSeller: true,
      isNew: false,
      colors: ['Navy', 'Charcoal', 'Sage', 'Ecru', 'Black'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      specifications: {
        Material: '80% Cotton, 20% Polyester',
        Weight: '450 GSM',
        Fit: 'Oversized',
        Hood: 'Drawstring',
        Pocket: 'Kangaroo',
        Care: 'Machine wash 30°C',
      },
      relatedIds: ['1', '2', '6'],
    },
    {
      id: '6',
      slug: 'running-sneakers',
      name: 'Performance Running Sneakers',
      brand: 'SpeedStep',
      category: 'Men',
      subCategory: 'Footwear',
      tags: ['running', 'sport', 'new'],
      description:
        'Lightweight mesh upper with responsive cushioning foam. Engineered for daily training with breathable construction and a durable rubber outsole.',
      shortDescription: 'Mesh upper • Responsive foam • 280g per shoe',
      price: 119.99,
      salePrice: 89.99,
      images: [
        'https://placehold.co/600x750/e94560/fff?text=Sneakers+Side',
        'https://placehold.co/600x750/e94560/fff?text=Sneakers+Top',
        'https://placehold.co/600x750/c73652/fff?text=Sneakers+Sole',
      ],
      rating: 4.4,
      reviewCount: 195,
      stock: 38,
      sku: 'SPD-SNK-006',
      isFeatured: true,
      isBestSeller: false,
      isNew: true,
      colors: ['Red/White', 'Black/White', 'Navy/Grey'],
      sizes: ['UK6', 'UK7', 'UK8', 'UK9', 'UK10', 'UK11', 'UK12'],
      specifications: {
        Upper: 'Engineered Mesh',
        Midsole: 'EVA Foam',
        Outsole: 'Rubber',
        Weight: '280g (size 9)',
        Drop: '8mm',
        Care: 'Spot clean',
      },
      relatedIds: ['1', '5', '7'],
    },
    {
      id: '7',
      slug: 'silk-blouse',
      name: 'Satin Silk Blouse',
      brand: 'BloomWear',
      category: 'Women',
      subCategory: 'Tops',
      tags: ['silk', 'elegant', 'office'],
      description:
        'Effortlessly elegant satin blouse with a relaxed drape and pearl button closure. Pairs beautifully with tailored trousers or denim.',
      shortDescription: '95% Polyester satin • Relaxed fit • Pearl buttons',
      price: 64.99,
      images: [
        'https://placehold.co/600x750/e8d5b7/333?text=Silk+Blouse+Front',
        'https://placehold.co/600x750/e8d5b7/333?text=Silk+Blouse+Back',
        'https://placehold.co/600x750/d4c0a0/333?text=Blouse+Detail',
      ],
      rating: 4.6,
      reviewCount: 156,
      stock: 33,
      sku: 'BLM-BLS-007',
      isFeatured: false,
      isBestSeller: true,
      isNew: false,
      colors: ['Champagne', 'Dusty Rose', 'Sky Blue', 'Ivory'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      specifications: {
        Material: '95% Polyester, 5% Elastane',
        Fit: 'Relaxed',
        Neckline: 'V-Neck',
        Closure: 'Pearl Buttons',
        Care: 'Dry clean recommended',
      },
      relatedIds: ['3', '8', '9'],
    },
    {
      id: '8',
      slug: 'wide-leg-trousers',
      name: 'High-Waist Wide Leg Trousers',
      brand: 'BloomWear',
      category: 'Women',
      subCategory: 'Trousers',
      tags: ['wide-leg', 'elegant', 'office'],
      description:
        'Fluid wide-leg trousers with a high waist and side zip. Cut from a linen blend for a relaxed, sophisticated silhouette.',
      shortDescription: 'Linen blend • High waist • Side zip',
      price: 74.99,
      salePrice: 54.99,
      images: [
        'https://placehold.co/600x750/5a5a7a/fff?text=Wide+Leg+Front',
        'https://placehold.co/600x750/5a5a7a/fff?text=Wide+Leg+Side',
        'https://placehold.co/600x750/4a4a6a/fff?text=Trouser+Detail',
      ],
      rating: 4.5,
      reviewCount: 98,
      stock: 24,
      sku: 'BLM-TRS-008',
      isFeatured: false,
      isBestSeller: false,
      isNew: true,
      colors: ['Black', 'Navy', 'Sand', 'Burgundy'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      specifications: {
        Material: '60% Linen, 40% Viscose',
        Fit: 'Wide Leg',
        Rise: 'High Waist',
        Closure: 'Side Zip + Hook',
        Leg: '102cm (size S)',
        Care: 'Hand wash cold',
      },
      relatedIds: ['3', '7', '9'],
    },
    {
      id: '9',
      slug: 'canvas-tote-bag',
      name: 'Heavy Canvas Tote Bag',
      brand: 'CraftLeather',
      category: 'Accessories',
      subCategory: 'Bags',
      tags: ['tote', 'canvas', 'everyday'],
      description:
        'Made from heavyweight waxed canvas with leather handles and a zip interior pocket. Built to carry everything from groceries to a laptop.',
      shortDescription: '16oz waxed canvas • Leather handles • Zip pocket',
      price: 59.99,
      images: [
        'https://placehold.co/600x750/4a7c59/fff?text=Canvas+Tote+Front',
        'https://placehold.co/600x750/4a7c59/fff?text=Canvas+Tote+Open',
        'https://placehold.co/600x750/3a6a49/fff?text=Tote+Detail',
      ],
      rating: 4.7,
      reviewCount: 203,
      stock: 56,
      sku: 'CRL-TOT-009',
      isFeatured: false,
      isBestSeller: true,
      isNew: false,
      colors: ['Olive', 'Navy', 'Tan', 'Black'],
      specifications: {
        Material: '16oz Waxed Canvas',
        Handles: 'Full-Grain Leather',
        Capacity: '20L',
        Dimensions: '40 × 36 × 12 cm',
        Closure: 'Magnetic Snap + Zip Pocket',
        Origin: 'UK',
      },
      relatedIds: ['4', '10', '11'],
    },
    {
      id: '10',
      slug: 'wool-winter-jacket',
      name: 'Wool Blend Winter Jacket',
      brand: 'NordLayer',
      category: 'Men',
      subCategory: 'Jackets',
      tags: ['wool', 'winter', 'premium'],
      description:
        'A structured single-breasted jacket in a premium wool blend. Fully lined with satin, featuring side pockets, an inside breast pocket, and horn buttons.',
      shortDescription: 'Wool blend • Fully lined • Single-breasted',
      price: 249.99,
      salePrice: 199.99,
      images: [
        'https://placehold.co/600x750/2c2c2c/fff?text=Wool+Jacket+Front',
        'https://placehold.co/600x750/2c2c2c/fff?text=Wool+Jacket+Back',
        'https://placehold.co/600x750/1a1a1a/fff?text=Jacket+Detail',
      ],
      rating: 4.8,
      reviewCount: 64,
      stock: 12,
      sku: 'NRD-JKT-010',
      isFeatured: true,
      isBestSeller: false,
      isNew: false,
      colors: ['Charcoal', 'Camel', 'Navy'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      specifications: {
        Shell: '70% Wool, 30% Polyester',
        Lining: '100% Polyester Satin',
        Fit: 'Tailored',
        Buttons: 'Horn',
        Pockets: '2 side + 1 inside breast',
        Care: 'Dry clean only',
      },
      relatedIds: ['2', '5', '11'],
    },
    {
      id: '11',
      slug: 'linen-summer-shorts',
      name: 'Linen Blend Summer Shorts',
      brand: 'Urbanwear',
      category: 'Men',
      subCategory: 'Shorts',
      tags: ['linen', 'summer', 'sale'],
      description:
        'Relaxed linen-blend shorts for warm days. Elasticated waist, side pockets, and a 7-inch inseam keep you cool and comfortable.',
      shortDescription: 'Linen blend • 7-inch inseam • Elasticated waist',
      price: 44.99,
      salePrice: 29.99,
      images: [
        'https://placehold.co/600x750/d4a96a/333?text=Linen+Shorts+Front',
        'https://placehold.co/600x750/d4a96a/333?text=Linen+Shorts+Side',
        'https://placehold.co/600x750/c49050/333?text=Shorts+Detail',
      ],
      rating: 4.3,
      reviewCount: 117,
      stock: 48,
      sku: 'URB-SRT-011',
      isFeatured: false,
      isBestSeller: false,
      isNew: false,
      colors: ['Sand', 'Sage', 'Navy', 'White'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      specifications: {
        Material: '55% Linen, 45% Cotton',
        Inseam: '7 inches',
        Waist: 'Elasticated + Drawstring',
        Pockets: '2 side',
        Care: 'Machine wash 30°C',
      },
      relatedIds: ['1', '2', '6'],
    },
    {
      id: '12',
      slug: 'leather-belt',
      name: 'Full-Grain Leather Belt',
      brand: 'CraftLeather',
      category: 'Accessories',
      subCategory: 'Belts',
      tags: ['leather', 'accessories', 'gift'],
      description:
        'Classic dress belt in full-grain leather with a polished silver buckle. Hand-stitched edges and two leather keeper loops.',
      shortDescription: 'Full-grain leather • Silver buckle • Hand-stitched',
      price: 49.99,
      images: [
        'https://placehold.co/600x750/6B4F14/fff?text=Leather+Belt+Front',
        'https://placehold.co/600x750/6B4F14/fff?text=Leather+Belt+Close',
        'https://placehold.co/600x750/4a3510/fff?text=Belt+Detail',
      ],
      rating: 4.9,
      reviewCount: 78,
      stock: 30,
      sku: 'CRL-BLT-012',
      isFeatured: false,
      isBestSeller: true,
      isNew: false,
      colors: ['Tan', 'Black', 'Dark Brown'],
      sizes: ['S (28-32")', 'M (32-36")', 'L (36-40")', 'XL (40-44")'],
      specifications: {
        Material: 'Full-Grain Leather',
        Width: '35mm',
        Buckle: 'Solid Brass, Silver Finish',
        Thickness: '3.5mm',
        Holes: '5',
        Origin: 'Italy',
      },
      relatedIds: ['4', '9', '10'],
    },
  ];

  private categories: Category[] = [
    {
      id: 'men',
      slug: 'men',
      name: "Men's",
      image: 'https://placehold.co/400x500/1a1a2e/fff?text=Men',
      productCount: 6,
    },
    {
      id: 'women',
      slug: 'women',
      name: "Women's",
      image: 'https://placehold.co/400x500/e94560/fff?text=Women',
      productCount: 4,
    },
    {
      id: 'accessories',
      slug: 'accessories',
      name: 'Accessories',
      image: 'https://placehold.co/400x500/8B6914/fff?text=Accessories',
      productCount: 3,
    },
    {
      id: 'sale',
      slug: 'sale',
      name: 'Sale',
      image: 'https://placehold.co/400x500/dc3545/fff?text=Sale',
      productCount: 4,
    },
    {
      id: 'new',
      slug: 'new',
      name: 'New In',
      image: 'https://placehold.co/400x500/28a745/fff?text=New+In',
      productCount: 4,
    },
    {
      id: 'footwear',
      slug: 'footwear',
      name: 'Footwear',
      image: 'https://placehold.co/400x500/555/fff?text=Footwear',
      productCount: 1,
    },
  ];

  private reviews: Review[] = [
    {
      id: 'r1',
      productId: '1',
      author: 'James M.',
      rating: 5,
      title: 'Best tee I own',
      body: 'Perfect weight, washes well after 20+ washes. Fits exactly as described.',
      date: new Date('2025-01-15'),
      verified: true,
      helpful: 34,
    },
    {
      id: 'r2',
      productId: '1',
      author: 'Sophie T.',
      rating: 4,
      title: 'Great quality',
      body: 'Love the fabric, slightly smaller than expected. Sizing up is recommended.',
      date: new Date('2025-02-03'),
      verified: true,
      helpful: 18,
    },
    {
      id: 'r3',
      productId: '3',
      author: 'Anna K.',
      rating: 5,
      title: 'Stunning dress!',
      body: 'Got so many compliments. True to size and the print is even more vibrant in person.',
      date: new Date('2025-01-22'),
      verified: true,
      helpful: 52,
    },
    {
      id: 'r4',
      productId: '5',
      author: 'Mike D.',
      rating: 5,
      title: 'Incredibly cosy',
      body: "Ordered in charcoal and it's perfect. Thick, soft, and great for autumn evenings.",
      date: new Date('2024-12-11'),
      verified: true,
      helpful: 41,
    },
    {
      id: 'r5',
      productId: '4',
      author: 'Laura P.',
      rating: 5,
      title: 'Worth every penny',
      body: 'High quality leather, beautiful stitching. Already developing a nice patina.',
      date: new Date('2025-01-08'),
      verified: true,
      helpful: 29,
    },
  ];

  getProducts(filter?: {
    category?: string;
    onSale?: boolean;
    isFeatured?: boolean;
    isBestSeller?: boolean;
    isNew?: boolean;
  }): Product[] {
    let result = [...this.products];
    if (filter?.category)
      result = result.filter(
        (p) =>
          p.category.toLowerCase() === filter.category!.toLowerCase() ||
          (filter.category === 'sale' && p.salePrice) ||
          (filter.category === 'new' && p.isNew),
      );
    if (filter?.onSale) result = result.filter((p) => !!p.salePrice);
    if (filter?.isFeatured) result = result.filter((p) => p.isFeatured);
    if (filter?.isBestSeller) result = result.filter((p) => p.isBestSeller);
    if (filter?.isNew) result = result.filter((p) => p.isNew);
    return result;
  }

  getProductById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  getProductBySlug(slug: string): Product | undefined {
    return this.products.find((p) => p.slug === slug);
  }

  getFeaturedProducts(): Product[] {
    return this.products.filter((p) => p.isFeatured).slice(0, 8);
  }

  getBestSellers(): Product[] {
    return this.products.filter((p) => p.isBestSeller).slice(0, 8);
  }

  getRelatedProducts(productId: string): Product[] {
    const product = this.getProductById(productId);
    if (!product?.relatedIds) return [];
    return product.relatedIds
      .map((id) => this.getProductById(id))
      .filter(Boolean) as Product[];
  }

  getCategories(): Category[] {
    return this.categories;
  }

  getReviews(productId: string): Review[] {
    return this.reviews.filter((r) => r.productId === productId);
  }

  searchProducts(query: string): Product[] {
    const q = query.toLowerCase();
    return this.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)),
    );
  }

  getEffectivePrice(product: Product): number {
    return product.salePrice ?? product.price;
  }

  getDiscountPercent(product: Product): number {
    if (!product.salePrice) return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
  }
}
