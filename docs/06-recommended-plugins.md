# Recommended Plugins

Essential plugins organized by category for a production-ready WooCommerce store.

---

## SEO

| Plugin         | Purpose                                          | Free / Paid  |
|----------------|--------------------------------------------------|--------------|
| **Yoast SEO** or **RankMath** | Meta titles, descriptions, XML sitemap, schema markup, breadcrumbs, social OG tags | Free (premium adds more) |
| **Yoast WooCommerce SEO** | Product schema, SEO fields for WooCommerce product editor | Paid (addon) |
| **Redirection** | 301/302 redirect management, broken link monitoring | Free |
| **Schema Pro** | Advanced JSON-LD schema for Product, FAQ, Review, Organization | Paid |

**Priority actions:**
- Enable XML sitemap (auto-submitted to Google Search Console)
- Configure `Product` schema with price, availability, rating
- Add `FAQPage` schema to FAQ page
- Canonical URLs for paginated archives and variable products

---

## Speed & Performance

| Plugin               | Purpose                                              | Free / Paid  |
|----------------------|------------------------------------------------------|--------------|
| **WP Rocket**        | Full-featured caching: page cache, browser cache, GZIP, lazy load, JS/CSS minify & defer | Paid         |
| **Imagify** or **ShortPixel** | Bulk image compression + WebP conversion on upload | Free tier / Paid |
| **Cloudflare**       | CDN, DDoS protection, edge caching                  | Free / Paid  |
| **Perfmatters**      | Disable unused scripts per page, DNS prefetch, heartbeat control | Paid |
| **LiteSpeed Cache**  | Alternative to WP Rocket if on LiteSpeed server      | Free         |

**Target metrics (Core Web Vitals):**
- LCP: < 2.5s
- CLS: < 0.1
- INP: < 200ms
- PageSpeed score: 90+ mobile, 95+ desktop

**Key optimizations:**
- Serve images in WebP
- Lazy load all below-fold images (native + plugin)
- Defer non-critical JS
- Preconnect to payment gateways (Stripe, PayPal CDNs)
- Use a CDN for static assets
- Enable GZIP / Brotli compression

---

## Security

| Plugin                     | Purpose                                          | Free / Paid  |
|----------------------------|--------------------------------------------------|--------------|
| **Wordfence Security**     | Firewall, malware scanner, brute-force protection, 2FA | Free / Paid |
| **WP Activity Log**        | Full audit log of all admin, user, and WooCommerce actions | Free / Paid |
| **UpdraftPlus**            | Automated daily backups to S3, Google Drive, Dropbox | Free / Paid |
| **Solid Security** (iThemes) | Hardening, file change detection, two-factor auth | Free / Paid |
| **WP Hide & Security Enhancer** | Obscure wp-admin URL, disable XML-RPC, remove version hints | Free |

**Security hardening checklist:**
- [ ] Move wp-admin to a custom URL
- [ ] Disable XML-RPC (unless needed for Jetpack/mobile app)
- [ ] Limit login attempts (Wordfence handles this)
- [ ] Enforce strong passwords for all admin users
- [ ] Enable 2FA for all editor/admin accounts
- [ ] SSL certificate (HTTPS) enforced sitewide
- [ ] Disable file editing in wp-admin (`define('DISALLOW_FILE_EDIT', true)` in wp-config.php)
- [ ] Daily automated backups with off-site storage
- [ ] PCI-DSS compliance for payment processing (Stripe/PayPal handle card data)
- [ ] GDPR compliance: cookie consent, privacy policy, data export/delete

---

## Analytics

| Plugin / Tool              | Purpose                                               | Free / Paid  |
|----------------------------|-------------------------------------------------------|--------------|
| **Google Analytics 4** (via GA4WP or GTM) | Traffic, acquisition, engagement, conversions | Free |
| **Google Tag Manager**     | Centralized tag management without touching code      | Free         |
| **MonsterInsights**        | GA4 dashboard inside WordPress, WooCommerce Enhanced Ecommerce | Free / Paid |
| **WooCommerce Google Analytics Integration** | Purchase events, cart events to GA4 | Free |
| **Hotjar**                 | Heatmaps, session recordings, conversion funnels      | Free / Paid  |
| **Lucky Orange**           | Heatmaps, live chat, visitor recordings               | Paid         |

**GA4 Enhanced Ecommerce Events to track:**
- `view_item` — product page view
- `add_to_cart` — add to cart
- `remove_from_cart` — cart removal
- `begin_checkout` — checkout started
- `add_payment_info` — payment method entered
- `purchase` — order completed (include revenue, tax, shipping)
- `view_item_list` — category / homepage product impressions
- `select_item` — product clicked from list

**KPIs to monitor:**
- Conversion rate (target: 2–4% for established stores)
- Average Order Value (AOV)
- Cart abandonment rate (target: < 65%)
- Bounce rate by landing page
- Revenue by traffic source (organic, paid, email, direct)

---

## Checkout Optimization

| Plugin               | Purpose                                                | Free / Paid  |
|----------------------|--------------------------------------------------------|--------------|
| **CartFlows**        | Custom checkout flows, upsells, order bumps, one-click upsells | Free / Paid |
| **WooFunnels**       | Sales funnels, checkout A/B testing, post-purchase offers | Paid        |
| **Checkout Field Editor** | Add/remove/reorder checkout fields                | Free / Paid  |
| **WooCommerce Stripe Gateway** | Cards, Apple Pay, Google Pay, iDEAL, SEPA | Free |
| **WooCommerce PayPal Payments** | PayPal, Pay Later, Venmo                     | Free         |
| **Klarna Payments**  | Buy Now Pay Later split payment                        | Free         |
| **Afterpay**         | BNPL for US, UK, AU, CA, NZ                            | Free         |

**Checkout conversion tactics:**
- Show progress indicator (Step 1: Information → Step 2: Shipping → Step 3: Payment)
- Express checkout buttons above the fold (Apple Pay, Google Pay, PayPal)
- Real-time address validation
- Autofill billing from shipping address with one click
- Display security badges + SSL lock near payment fields
- Cart abandonment recovery emails (see Email Marketing below)

---

## Email Marketing & Automation

| Plugin / Tool        | Purpose                                                 | Free / Paid  |
|----------------------|---------------------------------------------------------|--------------|
| **Klaviyo**          | Email + SMS marketing, automation flows, segmentation   | Free / Paid  |
| **Mailchimp**        | Email marketing, WooCommerce integration, automation    | Free / Paid  |
| **AutomateWoo**      | WooCommerce-native automation: cart recovery, win-back  | Paid         |
| **WooCommerce Follow-Ups** | Transactional + marketing email sequences         | Paid         |

**Essential automation flows:**
1. Welcome series (3 emails over 7 days for new subscribers)
2. Abandoned cart recovery (1h, 24h, 72h after abandonment)
3. Post-purchase review request (7 days after delivery)
4. Win-back campaign (90 days since last purchase)
5. Browse abandonment (viewed product but didn't add to cart)
6. Low stock alert ("Only 2 left of your wishlist item!")
7. Birthday discount email

---

## Wishlist, Compare & Social Proof

| Plugin                          | Purpose                                    | Free / Paid  |
|---------------------------------|--------------------------------------------|--------------|
| **YITH WooCommerce Wishlist**   | Full wishlist functionality                | Free / Paid  |
| **YITH WooCommerce Compare**    | Side-by-side product comparison            | Free         |
| **TrustPulse**                  | FOMO notifications ("Jane from NY just bought this") | Free / Paid |
| **WooCommerce Product Reviews Pro** | Photo reviews, rating breakdown, voting | Paid       |
| **Judge.me**                    | Reviews, Q&A, photo reviews, import       | Free / Paid  |

---

## Inventory & Operations

| Plugin                              | Purpose                                          | Free / Paid  |
|-------------------------------------|--------------------------------------------------|--------------|
| **WooCommerce Shipment Tracking**   | Add tracking numbers to orders                   | Free         |
| **ShipStation for WooCommerce**     | Label printing, multi-carrier, order management  | Paid service |
| **WooCommerce Print Invoices**      | PDF invoices and packing slips                   | Free / Paid  |
| **ATUM Inventory Management**       | Advanced stock management, purchase orders       | Free / Paid  |
| **WooCommerce Back In Stock Notifier** | Email alerts when out-of-stock product returns | Free / Paid |

---

## Loyalty & Gamification

| Plugin                              | Purpose                                         | Free / Paid  |
|-------------------------------------|-------------------------------------------------|--------------|
| **WooCommerce Points and Rewards**  | Earn points on purchases, redeem for discounts  | Paid         |
| **Gratisfaction**                   | Referral program, social sharing rewards        | Free / Paid  |
| **AffiliateWP**                     | Affiliate marketing program                     | Paid         |

---

## Page Builder & Theme

| Tool                    | Purpose                                          | Free / Paid  |
|-------------------------|--------------------------------------------------|--------------|
| **Kadence Theme**       | Fast, WooCommerce-optimized theme                | Free / Paid  |
| **Astra Theme**         | Lightweight, highly customizable                 | Free / Paid  |
| **Elementor Pro**       | Visual page builder with WooCommerce widgets     | Paid         |
| **Kadence Blocks**      | Gutenberg blocks for layouts                     | Free / Paid  |

**Recommended stack:**
- Theme: Kadence (free) or Astra (free)
- Builder: Gutenberg native blocks (performance) or Elementor Pro (flexibility)
- Avoid heavy page builders for product/category templates — use WooCommerce native templates

---

## Plugin Installation Priority

Install in this order to avoid conflicts:

1. Security (Wordfence, UpdraftPlus) — before anything else
2. SEO (Yoast / RankMath)
3. Performance (WP Rocket, Imagify)
4. Analytics (GA4 via GTM, MonsterInsights)
5. WooCommerce core extensions (Stripe, PayPal, Klarna)
6. Wishlist, Reviews, Shipment Tracking
7. Email Marketing (Klaviyo / Mailchimp)
8. Conversion (CartFlows, cart abandonment)
9. Loyalty (Points & Rewards)
