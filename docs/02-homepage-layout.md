# Homepage Layout

The homepage is the storefront's first impression. Sections are ordered to guide visitors from discovery to conversion.

---

## Section Order

```
1. Header / Navigation
2. Hero Banner
3. Category Showcase
4. Featured Products
5. Best Sellers
6. Promotional Banner
7. Customer Reviews
8. Newsletter Signup
9. Footer
```

---

## 1. Header / Navigation

See [04-navigation.md](./04-navigation.md) for full structure.

- Sticky header with logo, search bar, wishlist icon, account icon, cart icon (with item count badge)
- Top bar (optional): phone number, free shipping notice, currency/language switcher

---

## 2. Hero Banner

**Purpose:** Capture attention and drive traffic to priority collections or promotions.

**Layout options:**
- Full-width single slide
- Multi-slide carousel (2–4 slides, auto-advance 5s, pause on hover)
- Split-screen (image left, text right)

**Content per slide:**
```
- Background image or video (min 1440x600px, WebP format)
- Eyebrow text (e.g., "New Arrival")
- Headline (H1, max 60 chars)
- Subheadline (max 120 chars)
- Primary CTA button ("Shop Now", "Explore Collection")
- Optional secondary CTA ("Learn More")
```

**Technical specs:**
- Lazy-load images below the fold; preload hero image
- Mobile: stack to portrait crop (800x1000px recommended)
- ARIA label on carousel controls

---

## 3. Category Showcase

**Purpose:** Help users navigate directly to product categories.

**Layout:** Grid — 3 to 6 tiles (responsive: 2 cols mobile, 3 cols tablet, 6 cols desktop)

**Per category tile:**
```
- Category image (square or 4:3, 600x600px min)
- Category name (H3)
- Product count (optional)
- Link to category archive page
```

**Example categories:**
- Men's Clothing
- Women's Clothing
- Accessories
- Footwear
- Sale
- New Arrivals

---

## 4. Featured Products

**Purpose:** Highlight hand-picked or manually curated products.

**Layout:** Horizontal scroll (mobile) / 4-column grid (desktop)

**Per product card:**
```
- Product image with hover zoom or alternate image
- Badge: "New", "Sale", "Best Seller" (optional)
- Product name (H3)
- Star rating summary (e.g., 4.5 / 5)
- Price (with sale price if on discount)
- Quick-add to cart button (hover reveal)
- Wishlist heart icon
```

**WooCommerce tag:** Use `featured` product tag or a custom product attribute.

---

## 5. Best Sellers

**Purpose:** Build social proof through popularity signals.

**Layout:** Same card layout as Featured Products; data source = most sold products (last 30 days)

**WooCommerce:** Ordered by `orderby=popularity` query parameter or via widget.

**Optional enhancements:**
- "X sold this week" badge
- Low stock indicator ("Only 3 left")
- Progress bar showing units remaining vs. total stock

---

## 6. Promotional Banner

**Purpose:** Drive urgency or highlight a specific campaign (sale, seasonal, new collection).

**Layout options:**
- Full-width banner with background image and overlay text
- Two-column split: left text + right image
- Countdown timer (for limited-time offers)

**Content:**
```
- Campaign headline (e.g., "Summer Sale — Up to 50% Off")
- Supporting text (e.g., "Limited time only. Ends Sunday.")
- Countdown timer (days / hours / minutes / seconds)
- CTA button ("Shop the Sale")
- Background image or color gradient
```

---

## 7. Customer Reviews

**Purpose:** Build trust through authentic social proof.

**Layout:** Carousel of 3–5 review cards (auto-scroll disabled, manual navigation)

**Per review card:**
```
- Customer avatar or initials placeholder
- Customer name and location (optional)
- Star rating (1–5)
- Review headline
- Review body (truncated at 150 chars, expandable)
- Product name and link (optional)
- Verified Purchase badge
```

**Data source options:**
- WooCommerce native reviews
- Google Reviews widget
- Trustpilot / Yotpo embed

---

## 8. Newsletter Signup

**Purpose:** Grow email subscriber list for retention marketing.

**Layout:** Full-width band or centered card

**Content:**
```
- Headline: "Join the Community" / "Get 10% Off Your First Order"
- Subtext: "Subscribe for exclusive offers, new arrivals, and style tips."
- Email input field (placeholder: "Enter your email address")
- Submit button: "Subscribe"
- Privacy micro-copy: "No spam. Unsubscribe anytime."
- (Optional) checkbox for GDPR consent
```

**Integration:** Mailchimp, Klaviyo, or similar via WooCommerce plugin.

---

## 9. Footer

See [04-navigation.md](./04-navigation.md) for full footer menu structure.

**Footer sections:**
- Brand column: Logo, short tagline, social media icons
- Quick Links column: Main navigation links
- Customer Service column: FAQ, Returns, Track Order, Contact
- Contact column: Email, phone, address, business hours
- Payment icons row: Visa, Mastercard, PayPal, Apple Pay, Stripe
- Bottom bar: Copyright, Privacy Policy, Terms links

---

## Homepage Performance Checklist

- [ ] Hero image served in WebP, fallback JPEG
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms
- [ ] Featured Products section lazy-loaded
- [ ] Carousel has no auto-play by default (or pauses on user interaction)
- [ ] All CTAs tracked via Google Analytics 4 events
- [ ] Mobile-first responsive layout tested at 375px, 768px, 1280px, 1440px
- [ ] Schema markup: `WebSite`, `Organization`, `ItemList` for product sections
