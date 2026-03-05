# WooCommerce Store — Complete Structure

A complete reference and Angular-based frontend prototype for a modern WooCommerce ecommerce store selling physical products.

---

## Documentation

All store planning documentation is in the [`docs/`](./docs/) folder:

| File | Contents |
|------|----------|
| [01-pages.md](./docs/01-pages.md) | All required pages, slugs, templates, and setup checklist |
| [02-homepage-layout.md](./docs/02-homepage-layout.md) | Homepage sections in order: Hero, Categories, Products, Reviews, Newsletter |
| [03-product-page-layout.md](./docs/03-product-page-layout.md) | Full product page: gallery, variations, tabs, reviews, related products |
| [04-navigation.md](./docs/04-navigation.md) | Header mega menu, mobile drawer, mini cart, footer menu, sitemap |
| [05-woocommerce-features.md](./docs/05-woocommerce-features.md) | Filters, coupons, wishlist, shipping, payments, order tracking |
| [06-recommended-plugins.md](./docs/06-recommended-plugins.md) | SEO, speed, security, analytics, checkout plugins |
| [07-store-structure.md](./docs/07-store-structure.md) | Hosting stack, WP config, product data, REST API, launch checklist |

---

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero banner, categories, featured products, best sellers, reviews |
| Shop | `/shop` | Product archive with filters and sorting |
| Category | `/shop/{category}` | Filtered product grid per category |
| Product | `/product/{slug}` | Full product detail page |
| Cart | `/cart` | Cart items, coupon, shipping estimator |
| Checkout | `/checkout` | Billing, shipping, payment |
| My Account | `/my-account` | Orders, addresses, profile |
| About | `/about` | Brand story and trust signals |
| Contact | `/contact` | Contact form and store info |
| FAQ | `/faq` | Accordion Q&A |
| Privacy Policy | `/privacy-policy` | GDPR-compliant data policy |
| Terms | `/terms` | Terms of service and returns |

---

## Quick Start (Angular Dev Server)

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200/`

## Build

```bash
ng build
```

Build artifacts go to the `dist/` directory.

---

## Tech Stack

- **Frontend prototype:** Angular 18
- **Target platform:** WordPress + WooCommerce
- **Recommended theme:** Kadence or Astra (child theme)
- **Recommended builder:** Gutenberg or Elementor Pro

---

## Key Features Documented

- Product filters (price, size, color, brand, rating)
- Coupon system (percentage, fixed, BOGO, free shipping)
- Wishlist with share functionality
- Verified purchase reviews with photo support
- Multi-zone shipping with real-time calculator
- Order tracking (self-serve, no login required)
- Full plugin recommendations for SEO, security, analytics, and checkout

---

## License

MIT
