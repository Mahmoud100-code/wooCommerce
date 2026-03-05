# Product Page Layout

The product page is the highest-intent page in the store. Every element should serve to inform the customer and reduce friction toward adding to cart.

---

## Page Structure (Top to Bottom)

```
1. Breadcrumb Navigation
2. Product Gallery  (left column)
   Product Info     (right column)
   - Title
   - Rating Summary
   - Price
   - Variations
   - Quantity Selector
   - Add to Cart Button
   - Wishlist / Compare
   - Short Description
   - Meta (SKU, Category, Tags)
3. Product Tabs
   - Description
   - Specifications
   - Reviews
   - Shipping & Returns
4. Related Products
5. Recently Viewed (optional)
```

---

## 1. Breadcrumb Navigation

```
Home > Category > Sub-Category > Product Name
```

- Improves SEO and user orientation
- Use WooCommerce built-in breadcrumbs or Yoast SEO breadcrumbs
- Include `BreadcrumbList` schema markup

---

## 2. Product Gallery

**Layout:** Main image (left, ~55% width) + info panel (right, ~45% width)

**Gallery features:**
```
- Main image: Zoomable on hover (desktop), pinch-zoom (mobile)
- Thumbnail strip: Vertical (desktop) / Horizontal scroll (mobile)
  - 4–8 thumbnails max visible
- Image types:
  - Front view
  - Back view
  - Side / detail shots
  - Lifestyle / in-context shot
  - Variation-specific images (e.g., color swatch changes main image)
- Video support: Embed product video as a thumbnail item
- 360-degree view support (optional plugin)
```

**Image specs:**
- Minimum: 1000x1000px, square or portrait
- Format: WebP with JPEG fallback
- Max file size: 200KB after compression

---

## 3. Product Information Panel

### 3a. Title
- `<h1>` tag — brand name + product name + key variant (e.g., "Nike Air Max 270 — Men's Running Shoe")
- Max 70 characters for SEO

### 3b. Rating Summary
```
[★★★★☆] 4.2 / 5 — 128 Reviews   [Write a Review]
```
- Clickable — scrolls to Reviews tab
- Include `AggregateRating` schema

### 3c. Price
```
Regular price:  $89.99
Sale price:     $59.99   [Save 33%]
```
- Display both prices when on sale (strikethrough original)
- Show "Tax included" or "excl. tax" note based on settings
- Currency consistent with store settings

### 3d. Product Variations

**For variable products (e.g., clothing with size and color):**

```
COLOR:   [○ Black]  [○ White]  [● Navy]  [○ Red]
         (Swatch buttons — selected state highlighted)

SIZE:    [XS]  [S]  [M — Low Stock]  [L]  [XL — Out of Stock]
         (Text buttons — out of stock = greyed + strikethrough)

         [Size Guide Link]
```

**Behavior:**
- Selecting a variation updates: main image, price, stock status, SKU
- Out-of-stock variants are visible but disabled, not hidden
- "Size Guide" opens a modal or links to size guide page

### 3e. Quantity Selector
```
Qty:  [ − ]  [ 1 ]  [ + ]     Max: 10
```
- Min: 1, Max: configurable per product (stock-aware)
- Input validates on blur — resets to 1 if invalid

### 3f. Add to Cart Button
```
[  ADD TO CART  ]         ← Primary CTA, full width, high contrast
[  BUY IT NOW   ]         ← Secondary: direct to checkout (optional)
```
- Disabled state when: variation not selected, out of stock
- Success state: button text changes to "Added!" + cart icon animates
- Out of stock: replace with "Notify Me When Available" + email capture

### 3g. Wishlist / Compare
```
♡ Add to Wishlist    ⟳ Add to Compare
```
- Requires YITH Wishlist plugin
- Compare requires WooCommerce Compare plugin

### 3h. Short Description
- 2–3 sentences or a 3–5 bullet-point summary of key product benefits
- Appears below the cart button
- Editable in the WooCommerce product editor "Short Description" field

### 3i. Product Meta
```
SKU:        PRD-00123
Category:   Men's Footwear, Running
Tags:       Nike, Running Shoes, Air Max
```

### 3j. Trust Signals (below meta)
```
[Truck icon]  Free shipping on orders over $50
[Return icon] Free returns within 30 days
[Lock icon]   Secure checkout with SSL
[Star icon]   4.8/5 from 10,000+ customers
```

---

## 4. Product Tabs

### Tab 1: Description
- Full marketing description — benefits, use cases, brand story
- May include images, comparison tables, embedded video
- Formatted with H2/H3 headings, bullet lists

### Tab 2: Specifications
Tabular format:

| Attribute       | Value                     |
|-----------------|---------------------------|
| Material        | 100% Organic Cotton       |
| Weight          | 280 GSM                   |
| Fit             | Regular Fit               |
| Origin          | Made in Portugal          |
| Wash Care       | Machine wash cold, tumble dry low |
| Certification   | OEKO-TEX Standard 100     |

### Tab 3: Reviews
**Layout:**
```
Review Summary
--------------
Average: ★★★★☆ 4.2 / 5   |   128 reviews

Rating breakdown:
5★  ████████████████  68%
4★  ████████          18%
3★  ████               8%
2★  ██                 4%
1★  █                  2%

[Write a Review]  [Filter: Most Recent ▼]

Individual Reviews
------------------
[Avatar] John D. — Verified Purchase  ★★★★★
         "Great quality, fits true to size"
         Helpful (12) | Report
```

**Features:**
- Verified Purchase badge (WooCommerce native)
- Helpful vote / Flag as inappropriate
- Filter by star rating
- Pagination (10 reviews per page)
- Reply from store owner
- Photo reviews (via plugin: Photoreviews for WooCommerce)

### Tab 4: Shipping & Returns
```
SHIPPING
--------
- Standard Shipping: FREE on orders $50+  (5–7 business days)
- Express Shipping: $9.99  (2–3 business days)
- Overnight: $24.99  (next business day)

International shipping available to 50+ countries.
Rates calculated at checkout.

[Shipping Calculator]  ← Calculates based on postcode/country

RETURNS
-------
- Free returns within 30 days of delivery
- Items must be unworn, unwashed, with tags attached
- Start your return at: yourstore.com/returns
- Refund processed within 5–7 business days

[Start a Return]  [View Full Returns Policy]
```

---

## 5. Related Products

**Title:** "You Might Also Like" or "Complete the Look"

**Layout:** 4-column grid (2 on mobile)

**Data sources:**
- WooCommerce built-in related products (by category/tags)
- Manual "Cross-sells" or "Upsells" set on the product

---

## 6. Recently Viewed

**Title:** "Recently Viewed"

**Layout:** Horizontal scrollable row (up to 8 products)

**Implementation:** Cookie or localStorage-based; no login required

---

## Product Page SEO Checklist

- [ ] `<h1>` contains product name and primary keyword
- [ ] Meta title: `{Product Name} | {Category} | {Brand}`
- [ ] Meta description: price, key feature, CTA (max 160 chars)
- [ ] `Product` schema with: name, image, description, offers, aggregateRating
- [ ] Canonical URL set (avoid `?variation_id=` duplicates)
- [ ] Open Graph and Twitter Card meta tags for social sharing
- [ ] Alt text on all product images
- [ ] Product images included in XML sitemap
