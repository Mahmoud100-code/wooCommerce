# Store Structure & Developer Reference

Complete technical structure for building the WooCommerce store.

---

## WordPress & WooCommerce Requirements

| Component        | Minimum        | Recommended          |
|------------------|----------------|----------------------|
| PHP              | 8.0            | 8.2+                 |
| MySQL / MariaDB  | 8.0 / 10.6     | 8.0+ / 10.11+        |
| WordPress        | 6.4+           | Latest stable        |
| WooCommerce      | 8.0+           | Latest stable        |
| Memory Limit     | 256MB          | 512MB+               |
| Disk Space       | 10GB           | 50GB+ for images     |
| SSL              | Required       | Wildcard recommended |

---

## Hosting Stack Recommendation

| Layer         | Recommended Option                          |
|---------------|---------------------------------------------|
| Hosting       | Cloudways (DigitalOcean), Kinsta, WP Engine |
| Server        | Nginx + PHP-FPM 8.2                         |
| Cache         | Redis object cache + WP Rocket page cache   |
| CDN           | Cloudflare (free) or Bunny.net (paid)       |
| Email         | Postmark or SendGrid (transactional), Klaviyo (marketing) |
| Backups       | UpdraftPlus to S3 (daily automated)         |
| Monitoring    | UptimeRobot (free uptime) + Datadog (advanced) |

---

## File & Theme Structure

```
wp-content/
├── themes/
│   └── your-store-theme/           ← Child theme of Kadence or Astra
│       ├── style.css
│       ├── functions.php
│       ├── woocommerce/             ← WooCommerce template overrides
│       │   ├── single-product.php
│       │   ├── archive-product.php
│       │   ├── cart/
│       │   │   └── cart.php
│       │   ├── checkout/
│       │   │   └── form-checkout.php
│       │   └── emails/              ← Custom email templates
│       ├── templates/
│       │   ├── home.php
│       │   ├── page-about.php
│       │   └── page-contact.php
│       └── assets/
│           ├── css/
│           ├── js/
│           └── images/
├── plugins/
│   ├── woocommerce/
│   ├── yoast-seo/
│   ├── wp-rocket/
│   ├── wordfence/
│   ├── yith-woocommerce-wishlist/
│   ├── woocommerce-gateway-stripe/
│   └── ...
└── uploads/
    └── {year}/{month}/              ← Product images auto-uploaded here
```

---

## WooCommerce Settings Configuration

### General
```
Store Address:        [Your business address]
Selling locations:    All countries / Specific countries
Shipping locations:   Ship to all countries you sell to
Default currency:     USD (or your primary currency)
Currency position:    Left ($49.99)
Thousand separator:   ,
Decimal separator:    .
Number of decimals:   2
```

### Products
```
Shop page:            Shop
Add to cart:          Redirect to cart page → OFF (use AJAX add to cart)
Weight unit:          oz or kg
Dimension unit:       in or cm
Reviews:              Enable product reviews ✓
                      Show "verified owner" label ✓
                      Reviews can only be left by verified owners: optional
```

### Tax
```
Enable taxes:         ✓
Prices entered with tax: Exclusive (standard)
Calculate tax based on: Customer shipping address
Shipping tax class:   Standard
Display prices in shop: Excluding tax
Display prices during checkout: Including tax
Price display suffix: incl. VAT (if required)
Display tax totals:   As a single total
```

### Checkout
```
Guest checkout:       ✓ (enable for conversion)
Login / registration: Create account during checkout ✓
Terms and conditions: Link to /terms page
```

### Emails
```
From name:      [Store Name]
From address:   orders@yourstore.com
Header image:   [Store logo URL]
Footer text:    © 2025 Store Name | yourstore.com
Base color:     #2c2c2c (or brand color)
Background:     #f7f7f7
Body background:#ffffff
```

---

## Product Data Structure

### Product Fields (per product)

```
Basic:
  - Name (title)
  - Slug (auto-generated, editable)
  - Description (long) — HTML supported
  - Short Description — shown on product page above cart button
  - Images — gallery (main + extras)
  - Categories (hierarchical)
  - Tags (flat taxonomy)

Pricing:
  - Regular price
  - Sale price (with optional date range)
  - Tax class (standard, reduced, zero)

Inventory:
  - SKU (unique identifier)
  - Track stock ✓
  - Stock quantity
  - Low stock threshold
  - Allow backorders (No / Notify / Yes)

Shipping:
  - Weight
  - Dimensions (L × W × H)
  - Shipping class

Linked Products:
  - Upsells (shown on product page)
  - Cross-sells (shown on cart page)

Attributes:
  - Global: Color, Size (for variations)
  - Custom: Material, Origin, etc.

Variations (for variable products):
  - Each combination of attributes = one variation
  - Per variation: SKU, price, stock, image, weight, dimensions

Advanced:
  - Purchase note (shown on order confirmation)
  - Menu order
  - Enable reviews ✓
```

---

## Category Hierarchy Example

```
Shop
├── Men
│   ├── T-Shirts
│   ├── Shirts
│   ├── Trousers
│   ├── Jackets
│   └── Footwear
├── Women
│   ├── Dresses
│   ├── Tops
│   ├── Skirts
│   ├── Jackets
│   └── Footwear
├── Accessories
│   ├── Bags
│   ├── Belts
│   ├── Hats
│   └── Jewelry
├── New Arrivals    ← Virtual category (products tagged "new")
└── Sale            ← Virtual category (products on sale)
```

---

## Custom Post Types & Taxonomies

| Post Type       | Purpose                        |
|-----------------|--------------------------------|
| `product`       | WooCommerce products           |
| `shop_order`    | WooCommerce orders             |
| `shop_coupon`   | Coupons                        |
| `product_variation` | Variable product variants  |

| Taxonomy            | Type         | Purpose                  |
|---------------------|--------------|--------------------------|
| `product_cat`       | Hierarchical | Product categories       |
| `product_tag`       | Flat         | Product tags             |
| `product_type`      | Flat         | simple, variable, grouped|
| `pa_color`          | Global attr  | Color attribute          |
| `pa_size`           | Global attr  | Size attribute           |

---

## Database Tables (WooCommerce adds to WordPress)

```
wp_woocommerce_order_items
wp_woocommerce_order_itemmeta
wp_woocommerce_tax_rates
wp_woocommerce_tax_rate_locations
wp_woocommerce_shipping_zones
wp_woocommerce_shipping_zone_locations
wp_woocommerce_shipping_zone_methods
wp_woocommerce_payment_tokens
wp_woocommerce_payment_tokenmeta
wp_woocommerce_log
```

---

## REST API Endpoints

WooCommerce exposes a full REST API at `/wp-json/wc/v3/`:

| Resource         | Endpoint                                |
|------------------|-----------------------------------------|
| Products         | `GET /wp-json/wc/v3/products`           |
| Single Product   | `GET /wp-json/wc/v3/products/{id}`      |
| Categories       | `GET /wp-json/wc/v3/products/categories`|
| Orders           | `GET /wp-json/wc/v3/orders`             |
| Customers        | `GET /wp-json/wc/v3/customers`          |
| Coupons          | `GET /wp-json/wc/v3/coupons`            |
| Reports          | `GET /wp-json/wc/v3/reports`            |

Authentication: Consumer key / Consumer secret (generate in WooCommerce > Settings > Advanced > REST API)

---

## Launch Checklist

### Pre-launch
- [ ] SSL certificate installed and HTTPS enforced
- [ ] WooCommerce setup wizard completed
- [ ] All required pages created and assigned
- [ ] Test products with all variation combinations
- [ ] Payment gateways tested in sandbox/test mode
- [ ] Place a real test order end-to-end
- [ ] Shipping zones configured for all target countries
- [ ] Tax rates configured correctly
- [ ] Email templates customized and tested
- [ ] Legal pages: Privacy Policy, Terms, Refund Policy
- [ ] Cookie consent banner (GDPR) active
- [ ] SEO: XML sitemap submitted to Google Search Console
- [ ] Analytics: GA4 tracking verified in DebugView
- [ ] Core Web Vitals passing (test via PageSpeed Insights)
- [ ] Mobile responsiveness tested on real devices
- [ ] Forms tested: Contact, Newsletter, Reviews
- [ ] 301 redirects in place (if migrating from old site)
- [ ] Backup solution active before going live

### Post-launch (Week 1)
- [ ] Monitor 404 errors (Google Search Console)
- [ ] Check order emails arriving correctly
- [ ] Verify payment notifications and payouts
- [ ] Review first orders manually
- [ ] Set up abandoned cart automation
- [ ] Submit Google Merchant Center feed (for Shopping ads)
- [ ] Install Hotjar to watch first session recordings

---

## Performance Benchmarks (Targets)

| Metric                   | Target         |
|--------------------------|----------------|
| Time to First Byte (TTFB)| < 200ms        |
| Largest Contentful Paint | < 2.5s         |
| Total Blocking Time      | < 150ms        |
| Cumulative Layout Shift  | < 0.1          |
| PageSpeed Mobile Score   | > 85           |
| PageSpeed Desktop Score  | > 95           |
| Homepage load (3G)       | < 4s           |
| Product page load (3G)   | < 5s           |
