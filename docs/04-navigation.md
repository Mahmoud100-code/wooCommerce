# Navigation Structure

---

## Header Navigation

### Top Bar (optional, above main header)

```
[Left]  Free shipping on orders over $50  |  Use code WELCOME10 for 10% off
[Right] Track My Order  |  USD ($) ▾  |  EN ▾
```

---

### Main Header

```
[Logo]    [Search Bar: "Search products..."]    [Wishlist ♡]  [Account]  [Cart (3)]
```

**Primary Navigation Menu (horizontal, desktop):**

```
Home    Shop ▾    New Arrivals    Sale    About    Contact
```

**"Shop" Mega Menu:**

```
┌─────────────────────────────────────────────────────────────┐
│  MEN              WOMEN           ACCESSORIES    COLLECTIONS │
│  ─────────────    ─────────────   ──────────────  ──────────│
│  T-Shirts         Dresses         Bags            Summer '25 │
│  Shirts           Tops            Belts           Basics     │
│  Pants            Pants           Hats            Essentials │
│  Jackets          Jackets         Sunglasses      Limited Ed.│
│  Footwear         Footwear        Jewelry                    │
│  Activewear       Activewear      Wallets                    │
│                                                              │
│  [Banner: Shop Sale — Up to 50% Off]   [Shop Now]           │
└─────────────────────────────────────────────────────────────┘
```

**Mobile Header:**

```
[Hamburger ☰]  [Logo]  [Search]  [Cart (3)]

Drawer Menu (slides from left):
─────────────────────
  Home
  Shop
    > Men
    > Women
    > Accessories
    > New Arrivals
    > Sale
  About
  Contact
  ─────────────────────
  My Account
  Track Order
  Wishlist
  ─────────────────────
  USD ($)  |  EN
```

---

### Header Icons

| Icon       | Action                                              |
|------------|-----------------------------------------------------|
| Search     | Expands full-width search bar with live suggestions |
| Wishlist   | Links to `/wishlist` page (item count badge)        |
| Account    | Dropdown: Login / Register / My Account / Logout    |
| Cart       | Slide-out mini-cart drawer with checkout button     |

---

### Mini Cart Drawer

```
Your Cart (3 items)
─────────────────────────────────────
[Image]  Product Name
         Size: M  |  Color: Navy
         Qty: 1        $29.99   [×]

[Image]  Product Name
         One size
         Qty: 2        $49.98   [×]
─────────────────────────────────────
Subtotal:              $79.97
─────────────────────────────────────
[  VIEW CART  ]    [  CHECKOUT  ]
```

---

## Footer Navigation

**Footer layout:** 4-column grid (stacks on mobile)

```
┌──────────────────┬───────────────────┬───────────────────┬──────────────────┐
│   [LOGO]         │   QUICK LINKS     │   CUSTOMER CARE   │   CONTACT US     │
│                  │                   │                   │                  │
│   Your store     │   Home            │   FAQ             │   123 Store St.  │
│   tagline here.  │   Shop            │   Size Guide      │   City, Country  │
│                  │   New Arrivals    │   Shipping Info   │                  │
│   [FB] [IG]      │   Sale            │   Returns         │   +1 800 000 000 │
│   [TW] [TK]      │   About Us        │   Track Order     │   hello@shop.com │
│   [YT] [PIN]     │   Contact         │   Privacy Policy  │                  │
│                  │   Blog            │   Terms of Use    │   Mon–Fri 9–5pm  │
└──────────────────┴───────────────────┴───────────────────┴──────────────────┘

Payment Methods:
[Visa] [Mastercard] [PayPal] [Apple Pay] [Google Pay] [Stripe] [Amex]

─────────────────────────────────────────────────────────────────────────────
© 2025 Your Store Name. All rights reserved.  |  Privacy Policy  |  Terms
```

---

## Sitemap (URL Structure)

```
/                           → Homepage
/shop/                      → All products archive
/shop/category/             → Category archive
/shop/category/sub/         → Sub-category archive
/product/{slug}/            → Single product
/cart/                      → Cart page
/checkout/                  → Checkout
/order-received/{id}/       → Order confirmation
/my-account/                → Account dashboard
/my-account/orders/         → Order history
/my-account/edit-address/   → Address book
/my-account/edit-account/   → Profile settings
/about/                     → About page
/contact/                   → Contact page
/faq/                       → FAQ
/privacy-policy/            → Privacy policy
/terms/                     → Terms of service
/wishlist/                  → Wishlist (YITH plugin)
/track-order/               → Order tracking
/blog/                      → Blog archive (optional)
/blog/{slug}/               → Single blog post (optional)
```

---

## Breadcrumb Structure

```
Product page:   Home > Shop > Category > Product Name
Category page:  Home > Shop > Category
Cart:           Home > Cart
Checkout:       Home > Cart > Checkout
Account:        Home > My Account > {section}
```

---

## Navigation Implementation Notes

- Use `nav` element with `aria-label` for header and footer navs
- Active menu item gets `aria-current="page"`
- Mega menu keyboard accessible (Tab, Arrow keys, Escape to close)
- Mobile drawer traps focus when open
- Search: debounce 300ms, min 2 characters, show top 5 suggestions
- Skip-to-content link as first element in DOM for accessibility
