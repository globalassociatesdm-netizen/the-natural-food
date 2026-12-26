# The Natural Food (TNF) — Premium 3D Animated E-Commerce Platform

> **Nature's Finest. Delivered to Your Door.**  
> An enterprise-grade, 3D-animated online store, customer portal, store management system, and executive admin dashboard built for **The Natural Food** (Coimbatore, Tamil Nadu, India).

---

## 🌿 Brand Identity & Origin
- **Business Legal Name:** The Natural Food
- **Official Storefront & Fulfillment Hub:**  
  `5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002, India`
- **Phone:** `+91 93800 48373`
- **Customer Support Email:** `support@thenaturalfood.in`
- **Official Website:** [https://thenaturalfood.in/](https://thenaturalfood.in/)
- **GSTIN:** `33AAHCT1928K1Z5` (Tamil Nadu State Code: 33)
- **Currency:** Indian Rupee (INR ₹)
- **Timezone:** Asia/Kolkata (`IST`)

---

## 🚀 Key Architecture & Technology Stack
- **Framework:** Next.js 16 (App Router with TypeScript)
- **3D Graphics & Canvas:** Three.js (`three`), WebGL procedural dry fruits (almonds, cashews, walnuts, pistachios, cranberries) with pointer parallax and dynamic lighting
- **360° Interactive Product Viewer:** Three.js glass jar / packaging viewer with real-time drag rotation
- **Design System:** Custom Botanical Green (`#0B2318`, `#143626`, `#2D6A4F`), Warm Ivory (`#FAF8F5`), Sand Beige, and Muted Gold (`#C59B27`, `#D4AF37`)
- **State Management & Context:**
  - `CartContext`: LocalStorage sync, weight variant selection, free delivery progress bar, composite GST calculation, promo coupon engine
  - `WishlistContext`: Persistent customer favorites
  - `AuthContext`: Customer authentication, address book, and role-based Admin access
  - `NotificationContext`: Non-blocking botanical toast alerts
- **Payment Gateway Integration:** Razorpay India (UPI, RuPay, Visa, Mastercard, NetBanking) with interactive test simulation & webhook ready
- **Logistics Integration:** Shiprocket / Delhivery / BlueDart serviceability check, AWB generation, and step-by-step order tracking timeline
- **Invoice Generation:** Automatic server-validated GST Tax Invoices with composite 5% CGST/SGST breakdown and print/download view
- **Product Costing & Margin Engine:** Real-time procurement cost, packaging, inbound freight, labor, gateway fee (2%), gross profit, and margin % calculations

---

## 📂 Storefront Routes & Pages
| Route | Description |
|---|---|
| `/` | Homepage with 3D Hero, Category Carousel, Bestsellers, Combos, Hampers, Reviews, Recipes & Newsletter |
| `/shop` | Full catalogue with faceted filters (Category, Price slider, Dietary tags, In-stock) & Sorting |
| `/category/[slug]` | Dedicated category showcase (Nuts, Dry Fruits, Seeds, Mixes, Combos, Hampers, etc.) |
| `/product/[slug]` | Product details with 3D pack viewer, pack weight selector (250g/500g/1kg), stock check, PIN code serviceability, nutrition table, and reviews |
| `/cart` | Shopping basket with free shipping progress, coupon code entry, GST summary |
| `/checkout` | 4-step secure checkout with address autofill, shipping speed, Razorpay & COD |
| `/order-confirmation/[orderId]` | Order confirmation with confetti, delivery timeline, and printable GST Tax Invoice |
| `/track-order` | Order tracking by Order # or AWB with live milestone history |
| `/account` | Customer portal (order history, invoices, saved addresses) |
| `/account/wishlist` | Saved favorites with 1-click Add to Cart |
| `/corporate-gifting` | Bespoke corporate wooden hampers, laser engraving, and custom proposal form |
| `/about` | Coimbatore heritage, Robertson Road origin, farm-to-door commitment |
| `/contact` | Store address, phone, email, operating hours, and inquiry form |
| `/faqs` | Comprehensive answers on sourcing, packaging, shelf-life, and returns |
| `/shipping-policy` | Free shipping threshold (₹999), delivery timelines, and carrier details |
| `/refund-policy` | 7-day replacement guarantee for damaged seals and return processing |
| `/terms` & `/privacy-policy` | Production-standard terms of service and data protection |

---

## 🛡️ Protected Administration Dashboard (`/admin`)
Access the administrative dashboard via `/admin` (or `/admin/login`).

### Supported Roles:
- **Super Administrator:** Full access to all business operations, settings, and costing.
- **Store Manager:** Product catalogue management and customer oversight.
- **Order Fulfillment Desk:** Order lifecycle updating, carrier assignment, and AWB tracking.
- **Inventory Manager:** Stock balance adjustments and threshold monitoring.
- **Finance Manager:** Product costing, gross margin %, and GST tax reports.

### Admin Modules:
1. **Overview Dashboard (`/admin`):** Real-time gross sales, AOV, order status counts, bestselling products, stock warnings.
2. **Orders (`/admin/orders`):** Order status management (`Confirmed` -> `Processing` -> `Packed` -> `Shipped` -> `Delivered`), courier AWB input, invoice inspection.
3. **Products (`/admin/products`):** Catalogue CRUD, pack variants, selling price, MRP, stock, and procurement costs.
4. **Inventory (`/admin/inventory`):** SKU-level stock balances with inline batch adjustments (+10, +50) and low-stock alerts.
5. **Costing & Margins (`/admin/costing`):** Section 12 costing engine: Purchase cost + packaging + inbound freight + labor + 2% gateway fee vs selling price to derive net gross margins.
6. **Customers (`/admin/customers`):** Directory with order count, lifetime value (LTV), and contact info.
7. **Coupons (`/admin/coupons`):** Create promo codes (`NATURE10`, `FIRST50`, `COIMBATORE`, `HEALTHY2026`), discount %, min order thresholds.
8. **Shipping Engine (`/admin/shipping`):** Configure free delivery threshold (₹999), flat rates (₹60), COD fees (₹40), and Shiprocket credentials.
9. **Invoices (`/admin/invoices`):** Central tax invoice registry with instant print/save view.
10. **Store Settings (`/admin/settings`):** Registered Coimbatore address, GSTIN, Razorpay Key ID, and Resend API keys.

---

## 🛠️ Local Development & Scripts

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Automated Business Logic Test Suite
```bash
npm test
```
*Validates catalogue integrity, coupon discount calculation rules, free shipping threshold math, 5% composite GST extraction, and product margin equations.*

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build Production Bundle
```bash
npm run build
```

---

## 🔐 Production Deployment & Integration Checklist
To connect live third-party services in production, copy `.env.example` to `.env.local` and provide your credentials:

1. **Razorpay Payments:**
   - Sign up at [https://razorpay.com](https://razorpay.com)
   - Set `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
   - Configure webhook URL: `https://thenaturalfood.in/api/webhooks/razorpay`
2. **Shiprocket Logistics:**
   - Configure account at [https://shiprocket.in](https://shiprocket.in)
   - Set `SHIPROCKET_EMAIL` and `SHIPROCKET_PASSWORD`
3. **Resend Transactional Email:**
   - Verify domain `thenaturalfood.in` on [https://resend.com](https://resend.com)
   - Set `RESEND_API_KEY` and `EMAIL_FROM="The Natural Food <support@thenaturalfood.in>"`
4. **Hostinger MySQL Database & Prisma ORM:**
   - Configure Hostinger MySQL connection string in `DATABASE_URL` (`mysql://user:pass@127.0.0.1:3306/db_name`)
   - Generate Prisma client, apply migrations, and seed initial catalogue:
     ```bash
     npx prisma generate
     npx prisma migrate deploy
     npx prisma db seed
     ```

---
© 2026 The Natural Food. 5, Robertson Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002.
