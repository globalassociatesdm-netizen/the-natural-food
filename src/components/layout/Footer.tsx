"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Heart,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0B2318] text-[#FAF8F5] pt-16 pb-8 border-t border-[#D4AF37]/25 relative z-10">
      {/* Top Trust Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#2D6A4F]/40">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#143626]/60 border border-[#52B788]/20">
            <div className="p-2.5 rounded-xl bg-[#2D6A4F]/60 text-[#E6BE58] flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-white">
                All-India Express Delivery
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                Pan-India delivery: ₹100 up to 1 kg (+₹50 per extra 500g).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#143626]/60 border border-[#52B788]/20">
            <div className="p-2.5 rounded-xl bg-[#2D6A4F]/60 text-[#52B788] flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-white">
                100% Raw & Hand-Sorted
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                Zero artificial coloring, sulfur or preservatives. Pure botanical goodness.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#143626]/60 border border-[#52B788]/20">
            <div className="p-2.5 rounded-xl bg-[#2D6A4F]/60 text-[#E6BE58] flex-shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-white">
                Freshness Guaranteed
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                Hermetically sealed & nitrogen-flushed to retain crunch and natural aroma.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#143626]/60 border border-[#52B788]/20">
            <div className="p-2.5 rounded-xl bg-[#2D6A4F]/60 text-[#52B788] flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-white">
                Bespoke Luxury Gifting
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                Handcrafted wooden boxes and festive brass-accented dry fruit hampers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-[#FAF8F5] px-4 py-2.5 shadow-sm border border-[#D4AF37]/30"
            >
              <img
                src="/images/logo.webp"
                alt="The Natural Food - Coimbatore"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-gray-300 leading-relaxed max-w-sm">
              Discover nature’s finest California almonds, creamy W240 king cashews, Kashmiri walnuts, Turkish figs, and bespoke gift boxes. Carefully selected and freshly packaged in Coimbatore for everyday enjoyment.
            </p>

            <div className="pt-2 space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#52B788] flex-shrink-0 mt-0.5" />
                <span>
                  5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#52B788] flex-shrink-0" />
                <a href="tel:+919380048373" className="hover:text-[#E6BE58] transition">
                  +91 93800 48373
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#52B788] flex-shrink-0" />
                <a href="mailto:support@thenaturalfood.in" className="hover:text-[#E6BE58] transition">
                  support@thenaturalfood.in
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E6BE58] mb-4">
              Catalogue
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <Link href="/category/dry-fruits" className="hover:text-white transition">
                  Dry Fruits (Apricot, Raisins, Dates, Figs, Berries)
                </Link>
              </li>
              <li>
                <Link href="/category/nuts" className="hover:text-white transition">
                  Nuts (Almonds, Cashew, Pista, Walnut, Peanuts, Hazelnut)
                </Link>
              </li>
              <li>
                <Link href="/category/kitchen-special" className="hover:text-white transition">
                  Kitchen Special (Millets, Rice, Salt, Honey, Whole Spices)
                </Link>
              </li>
              <li>
                <Link href="/category/super-seeds" className="hover:text-white transition">
                  Super Seeds (Flax, Pumpkin, Basil, Chia, Cucumber, Sunflower, Watermelon)
                </Link>
              </li>
              <li>
                <Link href="/category/healthy-mix" className="hover:text-white transition">
                  Healthy Mix (Energy Mix, Berry Mix, Chai Masala, Badam Milk)
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition">
                  All Products Catalogue
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care & Tracking */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E6BE58] mb-4">
              Customer Support
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <Link href="/track-order" className="hover:text-white transition text-[#52B788] font-semibold">
                  Track Your Shipment
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition">
                  My Account & Invoices
                </Link>
              </li>
              <li>
                <Link href="/corporate-gifting" className="hover:text-white transition">
                  Corporate & Bulk Orders
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-white transition">
                  Shipping & Delivery Rates
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white transition">
                  Returns & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white transition">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Store Locator & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Privacy */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E6BE58] mb-4">
              Harvest Updates
            </h4>
            <p className="text-xs text-gray-300 mb-3 leading-relaxed">
              Subscribe for season harvest announcements, seasonal recipes, and exclusive patron discount codes.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#2D6A4F]/40 border border-[#52B788]/40 text-[#D8F3DC] text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#52B788]" />
                <span>Thank you! Welcome to The Natural Food family.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email"
                    className="w-full bg-[#143626] border border-[#52B788]/30 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-gray-400 focus:outline-none focus:border-[#E6BE58]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-[#2D6A4F] hover:bg-[#52B788] text-white rounded-lg transition"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400">
                  By subscribing, you agree to our Privacy Policy. No spam, ever.
                </p>
              </form>
            )}

            <div className="mt-6 pt-4 border-t border-[#2D6A4F]/30">
              <span className="text-[11px] text-gray-400 block mb-2 font-medium">
                100% Secure Payments
              </span>
              <img
                src="/images/payment-badges.webp"
                alt="Supported payment methods: UPI, RuPay, Visa, Mastercard, NetBanking"
                className="h-6 w-auto object-contain opacity-90"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#2D6A4F]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <p>
          © {new Date().getFullYear()} The Natural Food (thenaturalfood.in). All rights reserved. R.S. Puram, Coimbatore.
        </p>
        <div className="flex flex-wrap items-center gap-4 text-[11px]">
          <Link href="/privacy-policy" className="hover:text-[#E6BE58] transition">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link href="/terms" className="hover:text-[#E6BE58] transition">
            Terms & Conditions
          </Link>
          <span>•</span>
          <Link href="/shipping-policy" className="hover:text-[#E6BE58] transition">
            Shipping Policy
          </Link>
          <span>•</span>
          <Link href="/refund-policy" className="hover:text-[#E6BE58] transition">
            Refund Policy
          </Link>
          <span>•</span>
          <Link href="/admin/login" className="hover:text-white text-gray-400 font-mono transition">
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
