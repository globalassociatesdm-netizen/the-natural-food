"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  Leaf,
  Award,
  Star,
  ChevronRight,
  Heart,
  Gift,
  CheckCircle2,
  PhoneCall,
  Clock,
  Flame,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import HeroBanner from "@/components/home/HeroBanner";
import NutsSeedsCarousel from "@/components/home/NutsSeedsCarousel";
import ProductCard from "@/components/product/ProductCard";
import QuickViewModal from "@/components/product/QuickViewModal";
import { initialCategories } from "@/data/mockData";
import { useProducts } from "@/context/ProductContext";
import { Product } from "@/types";

export default function HomePage() {
  const { products } = useProducts();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedNutSlug, setSelectedNutSlug] = useState<string>("almonds");

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const nutsCollection = products.filter((p) => p.categorySlug === "nuts").slice(0, 4);
  const snackingCollection = products.filter(
    (p) => p.categorySlug === "super-seeds" || p.categorySlug === "healthy-mix"
  ).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      {/* 1. Slim Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Premium Header */}
      <Header />

      {/* Slide-over Cart Drawer */}
      <CartDrawer />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <main className="flex-1">
        {/* 3. Luxury Interactive Hero Showcase Banner (Compact Promo Banner) */}
        <HeroBanner />

        {/* 3b. Attractive Carousel of Nuts & Seeds */}
        <NutsSeedsCarousel
          selectedSlug={selectedNutSlug}
          onSelect={setSelectedNutSlug}
        />


        {/* 4. Shop by Category Section */}
        <section id="categories" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-widest block mb-2">
              Curated Harvests
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626]">
              Shop by Category
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              From crunchy California almonds to organic Peruvian chia seeds, explore our full spectrum of natural nutrition.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {initialCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-[#F4EFEA] border border-gray-100 shadow-xs hover:shadow-xl hover:border-[#D4AF37]/40 transition-all duration-500 flex flex-col justify-end p-5"
              >
                {/* Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2318]/90 via-[#0B2318]/40 to-transparent transition-opacity group-hover:opacity-95" />

                {/* Content */}
                <div className="relative z-10 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-[#E6BE58] font-bold block mb-1">
                    {cat.itemCount} Varieties
                  </span>
                  <h3 className="font-serif text-lg font-bold group-hover:text-[#E6BE58] transition leading-snug">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-300 mt-1 line-clamp-1 opacity-0 group-hover:opacity-100 transition duration-300">
                    {cat.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Best Sellers Section */}
        <section className="py-16 bg-[#F4EFEA]/70 border-y border-gray-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-xs font-bold text-[#C59B27] uppercase tracking-widest block mb-2">
                  Customer Favorites
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626]">
                  Best Selling Dry Fruits & Nuts
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Our most loved staples, chosen by thousands of healthy Indian households.
                </p>
              </div>

              <Link
                href="/shop?sort=popularity"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F] hover:text-[#143626] mt-4 md:mt-0 transition"
              >
                <span>View All Best Sellers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Featured Seasonal Collection Spotlight */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0B2318] to-[#1B4332] text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-[#D4AF37]/30 flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Background glowing orbs */}
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#C59B27]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-xl z-10">
              <span className="inline-flex items-center gap-1.5 bg-[#E6BE58]/20 border border-[#E6BE58]/40 text-[#E6BE58] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Flame className="w-3.5 h-3.5 text-[#E6BE58]" />
                Curated Monthly Pack
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
                The Daily Nutrition <br />
                <span className="gold-gradient-text">2kg Family Pack</span>
              </h2>
              <p className="text-sm text-gray-200 leading-relaxed mb-6 font-light">
                California Almonds (500g) + W240 Jumbo Cashews (500g) + Chile Light Walnuts (500g) + Turkish Royal Figs (500g). Packed in hermetic freshness bags.
              </p>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-3xl font-extrabold font-mono text-white">₹2,450</span>
                <span className="bg-[#143626] text-[#E6BE58] border border-[#E6BE58]/40 text-xs font-bold px-3 py-1 rounded-full shadow-inner">
                  2kg Combo (4 × 500g)
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/product/daily-nutrition-4-piece-family-wellness-pack"
                  className="bg-[#D4AF37] hover:bg-[#E6BE58] text-[#0B2318] px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition shadow-lg"
                >
                  Order Family Pack Now
                </Link>
                <Link
                  href="/category/dry-fruits"
                  className="border border-white/30 hover:bg-white/10 text-white px-6 py-3.5 rounded-full font-semibold text-xs transition"
                >
                  Explore Dry Fruits
                </Link>
              </div>
            </div>

            <div className="relative w-full lg:w-96 aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-[#0B2318]">
              <img
                src="/images/products/family_combo.jpg"
                alt="Daily Nutrition 4-Piece Family Wellness Pack"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 7. Premium Nuts Collection */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-widest block mb-2">
                Royal Tree Nuts
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626]">
                Premium Nuts Collection
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Hand-graded for size, color uniformity, and creamy, buttery crunch.
              </p>
            </div>

            <Link
              href="/category/nuts"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F] hover:text-[#143626] mt-4 md:mt-0 transition"
            >
              <span>Explore All Nuts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nutsCollection.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </section>

        {/* 8. Super Seeds & Healthy Mix Collection */}
        <section className="py-16 bg-[#F4EFEA]/70 border-t border-gray-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-widest block mb-2">
                  Energy & Cellular Wellness
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626]">
                  Super Seeds & Healthy Mix
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Chia, Flax, Pumpkin, Basil, Sunflower & Watermelon seeds plus Energy, Berry, Chai Masala & Badam Milk Mix.
                </p>
              </div>

              <Link
                href="/category/super-seeds"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F] hover:text-[#143626] mt-4 md:mt-0 transition"
              >
                <span>View Super Seeds & Healthy Mix</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {snackingCollection.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 9 & 10. Gift Hampers & Corporate Gifting */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#C59B27] uppercase tracking-widest block mb-2">
              Celebrations & Festivities
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626]">
              Luxury Gift Hampers & Corporate Caskets
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Thoughtful expressions of warmth for weddings, Diwali, anniversaries, and prestigious corporate partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-white border border-gray-100 p-8 shadow-md hover:shadow-xl transition flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-gray-50">
                  <img
                    src="/images/products/gift_hamper.jpg"
                    alt="Royal Wooden Hamper"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#0B2318] text-[#E6BE58] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Handmade Pine Wood
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#143626] mb-2">
                  The Royal Heritage Wooden Casket
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  Seasoned pine wood with brass latches containing 4 glass jars of Jumbo Almonds, W240 Cashews, Chile Walnuts, and Turkish Figs. Includes customizable gold-embossed greeting card.
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xl font-bold font-mono text-[#143626]">From ₹1,850</span>
                <Link
                  href="/product/royal-heritage-dry-fruit-wooden-box-hamper"
                  className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-6 py-2.5 rounded-full text-xs font-semibold transition"
                >
                  View Details & Order
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-[#0B2318] text-white p-8 sm:p-10 shadow-xl border border-[#D4AF37]/30 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E6BE58] mb-3">
                  <Gift className="w-4 h-4" />
                  <span>Custom Corporate Gifting</span>
                </div>
                <h3 className="font-serif text-3xl font-bold text-white mb-4">
                  Custom Branding & Bulk Logistics Across India
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed mb-6 font-light">
                  Partner with The Natural Food for company milestones, Diwali gifting, client appreciation, and executive hampers. We provide:
                </p>
                <ul className="space-y-2.5 text-xs text-gray-200 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#52B788]" />
                    <span>Custom laser-engraved corporate logo & ribbon branding</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#52B788]" />
                    <span>Personalized executive letters & customized nut selections</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#52B788]" />
                    <span>Direct doorstep delivery to employee addresses across 500+ Indian cities</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#52B788]" />
                    <span>Dedicated corporate account manager & GST invoice reconciliation</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/corporate-gifting"
                className="w-full text-center bg-[#D4AF37] hover:bg-[#E6BE58] text-[#0B2318] py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition shadow-lg"
              >
                Request Corporate Catalog & Quote
              </Link>
            </div>
          </div>
        </section>

        {/* 11 & 12. Brand Story & Why Choose The Natural Food */}
        <section className="py-20 bg-[#F4EFEA] border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-widest block mb-2">
                  Our Coimbatore Heritage
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626] mb-6 leading-tight">
                  Rooted in Trust, <br />
                  Harvested with Integrity.
                </h2>
                <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <p>
                    Nestled near Milk Company on Robertson Road, R.S. Puram, Coimbatore, <strong>The Natural Food</strong> began with a steadfast principle: authentic, wholesome nourishment should never be diluted by artificial polishes, sulfur bleaching, or stale warehouse transit.
                  </p>
                  <p>
                    We partner directly with certified ethical growers in California, Chile, Izmir, and local Indian coastal groves. Every shipment arrives directly to our Coimbatore sorting facility where it is hand-graded, moisture-tested, and sealed in hermetic nitrogen barrier packaging.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 mt-8 pt-6 border-t border-gray-300">
                  <div>
                    <span className="font-serif text-3xl font-extrabold text-[#143626] block">
                      100%
                    </span>
                    <span className="text-xs text-gray-600 font-medium">
                      Natural & Chemical-Free
                    </span>
                  </div>
                  <div>
                    <span className="font-serif text-3xl font-extrabold text-[#143626] block">
                      9+
                    </span>
                    <span className="text-xs text-gray-600 font-medium">
                      Months Shelf-Life Sealed
                    </span>
                  </div>
                </div>
              </div>

              {/* Feature pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-10 h-10 rounded-2xl bg-[#143626]/10 flex items-center justify-center text-[#2D6A4F] mb-4">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-[#143626] text-base mb-1">
                    Unpolished & Pure
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Zero chemical washing or wax glazes. Enjoy the authentic nutty flavor as nature intended.
                  </p>
                </div>

                <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-10 h-10 rounded-2xl bg-[#143626]/10 flex items-center justify-center text-[#2D6A4F] mb-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-[#143626] text-base mb-1">
                    Nitrogen Sealed
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Oxygen is purged to stop oxidation, keeping vital Omega oils and crisp crunch intact for months.
                  </p>
                </div>

                <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-10 h-10 rounded-2xl bg-[#143626]/10 flex items-center justify-center text-[#2D6A4F] mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-[#143626] text-base mb-1">
                    Strict Quality Audit
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Multi-stage sorting ensures every single pack is free from broken pieces and bitter kernels.
                  </p>
                </div>

                <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-10 h-10 rounded-2xl bg-[#143626]/10 flex items-center justify-center text-[#2D6A4F] mb-4">
                    <Truck className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-[#143626] text-base mb-1">
                    Direct Farm to Door
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Dispatched promptly via air and express surface networks across Tamil Nadu and all Indian states.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 13. Customer Testimonials using genuine reviews */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 bg-[#FAF8F5] border border-gray-200 px-3.5 py-1 rounded-full text-xs font-semibold text-gray-700 mb-2">
              <Star className="w-3.5 h-3.5 text-[#E6BE58] fill-[#E6BE58]" />
              <span>4.9 Star Verified Rating on Google</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626]">
              Real Words from Real Patrons
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Authentic verified customer reviews from Google and our loyal patrons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#E6BE58] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E6BE58]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-6">
                  “The Natural Food products are always excellent. You can trust and buy online , quality, packing and Co-ordination over phone awesome. They are known for their seamless service, we hv been buying dry fruits/nuts and spices from them last 3 yrs.”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#143626] text-[#E6BE58] font-bold text-xs flex items-center justify-center">
                  RB
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#143626]">Rathika Balasubramanaiyan</h4>
                  <span className="text-[10px] text-gray-400">Verified Google Review</span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#E6BE58] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E6BE58]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-6">
                  “Worthy for money and quality. The jumbo cashews and California almonds were fresh, crisp and perfectly sealed without moisture. Best dry fruits in Coimbatore!”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#2D6A4F] text-white font-bold text-xs flex items-center justify-center">
                  LT
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#143626]">Logesh T</h4>
                  <span className="text-[10px] text-gray-400">Verified Google Review</span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#E6BE58] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E6BE58]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-6">
                  “Ordered the Royal Heritage gift hampers for our company executive gifts. Outstanding presentation with carved wood and personalized cards. Seamless delivery on schedule!”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#C59B27] text-white font-bold text-xs flex items-center justify-center">
                  VK
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#143626]">Vignesh Kumar</h4>
                  <span className="text-[10px] text-gray-400">Corporate Patron</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 16. Complete Footer */}
      <Footer />
    </div>
  );
}
