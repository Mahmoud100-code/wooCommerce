# Required Pages

A complete WooCommerce store requires the following pages. Each page should be created in WordPress under **Pages > Add New** and assigned to the appropriate WooCommerce or custom template.

---

## Core WooCommerce Pages (Auto-generated)

These are created automatically by WooCommerce during setup. Do not delete them — they contain required shortcodes.

| Page          | Slug           | Shortcode / Template        | Notes                                          |
|---------------|----------------|-----------------------------|------------------------------------------------|
| Shop          | `/shop`        | WooCommerce Shop Template   | Product archive; lists all products            |
| Cart          | `/cart`        | `[woocommerce_cart]`        | Shows cart items, totals, coupon field         |
| Checkout      | `/checkout`    | `[woocommerce_checkout]`    | Billing, shipping, payment fields              |
| My Account    | `/my-account`  | `[woocommerce_my_account]`  | Login/register, orders, addresses, downloads   |

---

## Standard Store Pages

| Page           | Slug              | Template          | Key Content                                                   |
|----------------|-------------------|-------------------|---------------------------------------------------------------|
| Home           | `/`               | Homepage Template | Hero, categories, featured products, reviews, newsletter      |
| Category Page  | `/shop/{category}`| Archive Template  | Filtered product grid, sidebar filters, sort controls         |
| Product Page   | `/product/{slug}` | Single Product    | Gallery, price, variations, cart button, reviews, related     |
| About          | `/about`          | Page              | Brand story, team, mission, trust signals                     |
| Contact        | `/contact`        | Page              | Contact form, map, phone/email, business hours                |
| FAQ            | `/faq`            | Page              | Accordion Q&A: shipping, returns, payments, sizing            |
| Privacy Policy | `/privacy-policy` | Page              | GDPR-compliant data usage policy                              |
| Terms          | `/terms`          | Page              | Terms of service, refund and return policy                    |

---

## Optional but Recommended Pages

| Page             | Slug              | Plugin Required     | Purpose                                   |
|------------------|-------------------|---------------------|-------------------------------------------|
| Wishlist         | `/wishlist`       | YITH Wishlist       | Saved products for later purchase         |
| Order Tracking   | `/track-order`    | WooCommerce built-in| Customer self-serve order tracking        |
| Store Locator    | `/store-locator`  | WP Store Locator    | Physical store locations (if applicable)  |
| Loyalty Rewards  | `/rewards`        | WooCommerce Points  | Points balance and redemption             |
| Size Guide       | `/size-guide`     | Page                | Product sizing reference tables           |
| Returns Portal   | `/returns`        | Page / Plugin       | Self-serve returns request form           |

---

## WooCommerce Endpoint Pages (Tabs inside My Account)

These are virtual pages managed by WooCommerce endpoints:

- `my-account/orders` — Order history
- `my-account/view-order/{id}` — Single order detail
- `my-account/downloads` — Digital downloads (if applicable)
- `my-account/edit-address` — Billing & shipping addresses
- `my-account/payment-methods` — Saved payment methods
- `my-account/edit-account` — Profile and password update
- `my-account/lost-password` — Password reset flow

---

## Page Setup Checklist

- [ ] Assign all WooCommerce core pages in **WooCommerce > Settings > Advanced > Page Setup**
- [ ] Set Homepage as a static page in **Settings > Reading**
- [ ] Add SEO meta title and description for each page (using Yoast SEO or RankMath)
- [ ] Set canonical URLs to avoid duplicate content on paginated archives
- [ ] Add structured data markup to Product, FAQ, and Contact pages
- [ ] Enable breadcrumbs on Category and Product pages
