# WooCommerce Features

Core features to configure and implement for a fully functional physical-product store.

---

## 1. Product Catalog & Filtering

### Product Types
- Simple product — single variant, fixed price
- Variable product — multiple attributes (size, color, material)
- Grouped product — related products sold together
- External / Affiliate product — links to third-party

### Product Attributes
```
Global attributes (reusable across all products):
  - Color        (values: Red, Blue, Black, White, Navy, ...)
  - Size         (values: XS, S, M, L, XL, XXL)
  - Material     (values: Cotton, Polyester, Linen, Wool, ...)

Product-specific attributes:
  - Custom fields per product (e.g., Fit, Inseam, Pattern)
```

### Archive / Category Page Filters (sidebar or top filter bar)

| Filter Type   | Implementation                    |
|---------------|-----------------------------------|
| Category      | Checkboxes — multi-select         |
| Price Range   | Dual-handle slider + input fields |
| Size          | Checkbox or button toggle         |
| Color         | Color swatch toggle               |
| Brand         | Checkbox list with search         |
| Rating        | Star filter (min 4★, etc.)        |
| Availability  | Toggle: In Stock Only             |
| Sale Items    | Toggle: On Sale Only              |

**Plugin:** WooCommerce Product Filter (HUSKY) or FacetWP for advanced filtering.

### Sorting Options (dropdown)
- Default sorting (store ordering)
- Popularity (most sold)
- Average rating
- Newness (most recent)
- Price: low to high
- Price: high to low

---

## 2. Cart & Coupon System

### Cart Features
- Persistent cart (saved across sessions for logged-in users)
- Guest cart (stored in cookies/session for non-logged users)
- Quantity update inline (no page reload)
- Remove item button
- Save for later (move to wishlist)
- Cart item count in header (live update via AJAX)
- Coupon code field
- Shipping estimator (postcode-based)
- Cart totals: subtotal, shipping, discount, taxes, total

### Coupon Types
| Coupon Type          | Example                             |
|----------------------|-------------------------------------|
| Percentage discount  | 20% off entire order                |
| Fixed cart discount  | $10 off orders over $50             |
| Fixed product        | $5 off specific product             |
| Free shipping        | Free shipping for this order        |
| BOGO                 | Buy 1 get 1 free (requires plugin)  |
| First order only     | Restrict to new customers           |
| Single use           | One-time use per customer           |

### Coupon Restrictions
- Minimum / maximum order amount
- Expiry date
- Usage limit per coupon
- Usage limit per customer
- Include / exclude specific products or categories
- Email address restrictions (e.g., VIP list)

---

## 3. Wishlist

**Plugin:** YITH WooCommerce Wishlist (free/premium)

### Features
- Add to wishlist from product card (no page reload)
- Add to wishlist from product page
- Multiple wishlists (premium — e.g., "Birthday List", "Favorites")
- Share wishlist via link, email, or social
- Move from wishlist to cart
- Wishlist count in header icon
- Notify when wishlist item goes on sale (premium)
- Wishlist persistence for guests (localStorage) and logged-in users (database)

---

## 4. Product Reviews

### WooCommerce Built-in Reviews
- Star rating (1–5) + text review
- Verified Purchase badge
- Admin approval option
- Review replies from store owner

### Enhanced Review Features (plugins)
- Photo / video reviews (Photoreviews for WooCommerce)
- Review reminders via email (WooCommerce Follow-Ups)
- Incentivized reviews — reward points for leaving a review
- Import reviews from external platforms
- Review filtering by star rating
- Helpful votes (thumbs up/down)

### Review Moderation
- Enable in: WooCommerce > Settings > Products > Enable reviews
- Option to require purchase before review
- Manual approval workflow
- Spam protection via Akismet

---

## 5. Shipping

### Shipping Zones
Configure in **WooCommerce > Settings > Shipping > Shipping Zones**

Example zones:
```
Zone 1: Domestic (United States)
  - Free Shipping  (min order: $50)
  - Flat Rate:     $5.99
  - Local Pickup:  Free

Zone 2: Canada
  - Flat Rate:     $12.99
  - Express:       $24.99

Zone 3: Europe
  - International: $19.99

Zone 4: Rest of World
  - International: $29.99
```

### Shipping Calculator
- Displayed on cart page
- Customer enters postcode + country
- Returns available shipping methods and rates

### Shipping Classes
- Assign to products with special requirements (e.g., heavy/bulky, fragile, oversized)
- Different rates per class per zone

### Real-time Rate Plugins
- ShipStation for WooCommerce
- WooCommerce UPS Shipping
- WooCommerce FedEx Shipping
- USPS Shipping Method

---

## 6. Order Tracking

### WooCommerce Order Statuses
```
Pending payment → Processing → On Hold → Shipped → Completed → Cancelled → Refunded → Failed
```

### Customer-facing Tracking
- Order confirmation email with tracking number
- "Track Order" page (no login required — uses order number + email)
- My Account > Orders > View Order (shows current status + tracking link)
- Automated status update emails at each stage

### Admin Order Management
- Bulk status update
- Add tracking number and carrier (plugin: WooCommerce Shipment Tracking)
- Printable packing slips (plugin: WooCommerce Print Invoices & Packing Lists)
- Partial fulfillment / split shipping

### Carrier Integration
- ShipStation, EasyPost, Shippo
- Auto-generate labels
- Sync tracking numbers back to WooCommerce orders

---

## 7. Payment Gateways

| Gateway            | Plugin                        | Fees (typical)       |
|--------------------|-------------------------------|----------------------|
| Stripe             | WooCommerce Stripe            | 2.9% + $0.30        |
| PayPal             | WooCommerce PayPal            | 3.49% + $0.49       |
| Apple Pay          | Via Stripe                    | Included with Stripe |
| Google Pay         | Via Stripe                    | Included with Stripe |
| Klarna (BNPL)      | Klarna for WooCommerce        | Variable             |
| Afterpay/Clearpay  | Afterpay for WooCommerce      | Variable             |
| Bank Transfer      | WooCommerce (built-in)        | None                 |
| Cash on Delivery   | WooCommerce (built-in)        | None                 |

**Always enable:**
- Stripe (cards + Apple/Google Pay)
- PayPal (huge customer trust)
- At least one BNPL option (Klarna or Afterpay)

---

## 8. Taxes

- Configure in: WooCommerce > Settings > Tax
- Set tax rates per country / state / postcode
- Enable tax-inclusive or tax-exclusive pricing
- Display tax on cart and order emails
- Integration: TaxJar or Avalara for automated US sales tax compliance

---

## 9. Inventory Management

- Enable in: WooCommerce > Settings > Products > Inventory
- Stock quantity per product / per variation
- Low stock threshold notifications (email alert to admin)
- Out-of-stock behavior: hide product or show with "Out of Stock" badge
- Backorder setting: allow / do not allow / allow but notify customer
- Reserved stock: hold for X minutes during checkout

---

## 10. Customer Accounts

### Registration / Login
- Guest checkout allowed (recommended for conversion)
- Optional account creation at checkout
- Social login (Google, Facebook) via plugin: Nextend Social Login

### My Account Dashboard
```
Dashboard       → Summary + recent orders
Orders          → Full order history + re-order button
Downloads       → Digital products (if applicable)
Addresses       → Billing + shipping address book
Payment Methods → Saved cards (Stripe token)
Account Details → Name, email, password
Wishlist        → (YITH plugin)
Loyalty Points  → (if points plugin active)
```

---

## 11. Email Notifications

### Customer Emails (automatic)
| Trigger                  | Email Template                  |
|--------------------------|---------------------------------|
| Order placed             | New Order Confirmation          |
| Order processing         | Your Order is Being Processed   |
| Order shipped            | Your Order Has Shipped          |
| Order completed          | Order Complete                  |
| Order cancelled          | Order Cancelled                 |
| Refund issued            | Refund Issued                   |
| Account created          | Welcome to [Store]              |
| Password reset           | Password Reset Link             |
| Low stock (admin)        | Low Stock Alert                 |

**Customize emails:** WooCommerce > Settings > Emails
**Style emails:** Use Kadence WooCommerce Email Designer or custom PHP templates

---

## 12. Checkout Optimization

- One-page / inline checkout layout
- Guest checkout enabled
- Address autocomplete (Google Places API)
- Inline field validation (real-time)
- Save address for returning customers
- Express checkout buttons at top (Apple Pay, Google Pay, PayPal)
- Order notes field
- Gift message field (plugin: WooCommerce Order Notes)
- Upsell bump on checkout (plugin: CartFlows or WooFunnels)
- Trust badges below checkout button
