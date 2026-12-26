"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { initialCoupons } from "@/data/mockData";

export default function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    itemCount,
    subtotal,
    discountAmount,
    formattedWeight,
    shippingFee,
    totalAmount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const hasActiveCoupons = initialCoupons.some((c) => c.isActive);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const ok = applyCoupon(couponCode);
    if (ok) setCouponCode("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <span className="font-semibold text-[#143626]">Shopping Basket</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626] mb-8">
          Your Shopping Basket ({itemCount} {itemCount === 1 ? "Item" : "Items"})
        </h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 sm:p-16 text-center max-w-xl mx-auto shadow-sm">
            <div className="w-20 h-20 rounded-full bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#143626] mb-2">
              Your basket is currently empty
            </h2>
            <p className="text-xs text-gray-500 max-w-sm mx-auto mb-8">
              Explore our fresh 2026 harvest of California Supreme almonds, jumbo cashews, and artisan gift boxes.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#143626] hover:bg-[#2D6A4F] text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition shadow-md"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Items Column (2 Cols) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Weight-Based Delivery Rate Card */}
              <div className="bg-[#FAF8F5] p-5 rounded-3xl border border-[#D4AF37]/30 shadow-xs">
                <div className="flex flex-wrap justify-between items-center gap-2 text-xs font-semibold text-[#143626]">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#2D6A4F]" />
                    <span>
                      Total Package Weight:{" "}
                      <strong className="font-mono text-[#143626]">{formattedWeight}</strong>
                    </span>
                  </span>
                  <span className="font-mono text-[#2D6A4F] font-bold">
                    Delivery Charge: ₹{shippingFee}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5">
                  Delivery charges apply to all orders based on weight: <strong>₹100</strong> up to 1 kg, plus <strong>₹50</strong> for every extra 500 grams above 1 kg.
                </p>
              </div>

              {/* Items Card */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xs divide-y divide-gray-100 overflow-hidden">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 rounded-2xl bg-[#F4EFEA] overflow-hidden flex-shrink-0 border border-gray-100">
                        <img
                          src={item.product.images[0] || "/images/logo.webp"}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="font-serif font-bold text-sm sm:text-base text-[#143626] hover:text-[#2D6A4F] transition"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Pack Size: <span className="font-semibold text-gray-800">{item.variant.weight}</span>
                        </p>
                        <span className="font-mono text-xs text-[#2D6A4F] font-bold mt-1 block">
                          ₹{item.variant.price} each
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-8">
                      {/* Quantity Modifier */}
                      <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-200 transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold font-mono text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-200 transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Line Item Total */}
                      <div className="text-right">
                        <span className="font-mono font-bold text-base text-[#143626] block">
                          ₹{item.variant.price * item.quantity}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[11px] text-red-500 hover:underline flex items-center gap-1 mt-1 ml-auto"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-xs">
                <Link
                  href="/shop"
                  className="font-semibold text-[#2D6A4F] hover:underline"
                >
                  ← Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="text-gray-400 hover:text-red-600 transition"
                >
                  Clear entire basket
                </button>
              </div>
            </div>

            {/* Right Summary Column */}
            <div className="space-y-6">
              {/* Promo Code Card (shown only when coupons are active) */}
              {hasActiveCoupons && (
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
                  <h3 className="font-serif font-bold text-sm text-[#143626] mb-3">
                    Have a Coupon Code?
                  </h3>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-[#143626]/5 border border-[#52B788]/40 p-3 rounded-2xl text-xs">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-[#2D6A4F]" />
                        <div>
                          <span className="font-bold text-[#143626] font-mono">{appliedCoupon.code}</span>
                          <span className="text-gray-500 text-[11px] block">{appliedCoupon.description}</span>
                        </div>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-red-500 hover:underline font-bold text-[11px]"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="Enter coupon code"
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs uppercase font-mono tracking-wider focus:outline-none focus:border-[#2D6A4F]"
                      />
                      <button
                        type="submit"
                        className="bg-[#143626] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#2D6A4F] transition"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Order Breakdown Card */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
                <h3 className="font-serif font-bold text-base text-[#143626] pb-3 border-b border-gray-100">
                  Order Summary
                </h3>

                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono font-bold text-gray-800">₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#2D6A4F] font-bold">
                      <span>Coupon Discount</span>
                      <span className="font-mono">-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery Charges ({formattedWeight})</span>
                    <span className="font-mono font-bold text-gray-800">₹{shippingFee}</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-400">
                    <span>Estimated GST (5%)</span>
                    <span>Included in item price</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline">
                  <div>
                    <span className="text-sm font-bold text-[#143626]">Grand Total</span>
                    <span className="text-[10px] text-gray-400 block">INR (₹)</span>
                  </div>
                  <span className="text-2xl font-extrabold font-mono text-[#143626]">
                    ₹{totalAmount}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 mt-4"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Guarantees Box */}
              <div className="p-4 bg-[#EBE5DF]/50 rounded-2xl border border-gray-200/80 space-y-2.5 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2D6A4F]" />
                  <span>100% Genuine Harvest Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#2D6A4F]" />
                  <span>Dispatched directly from Coimbatore</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-[#2D6A4F]" />
                  <span>Hassle-free replacement for damages</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
