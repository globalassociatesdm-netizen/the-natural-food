"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Check, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { initialCoupons } from "@/data/mockData";

export default function CartDrawer() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    itemCount,
    subtotal,
    discountAmount,
    formattedWeight,
    shippingFee,
    totalAmount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const hasActiveCoupons = initialCoupons.some((c) => c.isActive);

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput.trim());
    if (success) setCouponInput("");
  };

  return (
    <div className="fixed inset-0 z-[999] overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#D4AF37]/20 shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-gray-200 bg-[#143626] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#E6BE58]" />
              <h2 className="text-base font-serif font-bold tracking-wide">
                Your Basket ({itemCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition"
              aria-label="Close basket"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Weight-Based Delivery Info Bar */}
          <div className="bg-[#EBE5DF]/70 px-5 py-3 border-b border-gray-200">
            <div className="flex justify-between items-center text-xs font-medium text-[#143626]">
              <span>
                Package Weight:{" "}
                <strong className="font-mono text-[#143626]">{formattedWeight}</strong>
              </span>
              <span className="font-mono font-bold text-[#2D6A4F]">
                Delivery: ₹{shippingFee}
              </span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              ₹100 up to 1 kg • +₹50 per extra 500g above 1 kg
            </p>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#143626]/10 flex items-center justify-center mb-4 text-[#2D6A4F]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-[#143626] mb-1">
                  Your cart is empty
                </h3>
                <p className="text-xs text-gray-500 max-w-xs mb-6">
                  Explore our farm-fresh Californian almonds, jumbo cashews, and artisanal gift boxes.
                </p>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="bg-[#1B4332] text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-[#2D6A4F] transition shadow-md"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-white rounded-2xl border border-gray-100 shadow-xs hover:border-[#D4AF37]/30 transition"
                >
                  {/* Image */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F4EFEA] flex-shrink-0 border border-gray-100">
                    <img
                      src={item.product.images[0] || "/images/logo.webp"}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => setIsCartDrawerOpen(false)}
                          className="text-xs font-semibold text-[#143626] hover:text-[#C59B27] transition line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 p-0.5 transition"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        Pack: <span className="font-semibold text-gray-700">{item.variant.weight}</span>
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center border border-gray-200 rounded-full overflow-hidden bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-gray-600 hover:bg-gray-200 text-xs transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold font-mono text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-gray-600 hover:bg-gray-200 text-xs transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-[#143626]">
                          ₹{item.variant.price * item.quantity}
                        </span>
                        {item.variant.mrp > item.variant.price && (
                          <span className="text-[10px] text-gray-400 line-through block">
                            ₹{item.variant.mrp * item.quantity}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Breakdown */}
          {items.length > 0 && (
            <div className="p-5 border-t border-gray-200 bg-white space-y-3">
              {/* Promo Code Box (shown only when coupons are active) */}
              {hasActiveCoupons &&
                (appliedCoupon ? (
                  <div className="flex items-center justify-between bg-[#143626]/5 border border-[#52B788]/40 px-3 py-2 rounded-xl text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-[#2D6A4F]" />
                      <div>
                        <span className="font-bold text-[#143626] font-mono">{appliedCoupon.code}</span>
                        <span className="text-gray-500 text-[11px] block">{appliedCoupon.description}</span>
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-red-500 hover:underline text-[11px] font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs uppercase font-mono tracking-wider focus:outline-none focus:border-[#2D6A4F]"
                    />
                    <button
                      type="submit"
                      className="bg-[#143626] text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-[#2D6A4F] transition"
                    >
                      Apply
                    </button>
                  </form>
                ))}

              {/* Price rows */}
              <div className="space-y-1.5 text-xs text-gray-600 pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">₹{subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#2D6A4F] font-semibold">
                    <span>Coupon Discount</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges ({formattedWeight})</span>
                  <span className="font-semibold text-gray-800">₹{shippingFee}</span>
                </div>
                <div className="flex justify-between text-[11px] text-gray-400">
                  <span>Inclusive of 5% GST</span>
                  <span>(Tax included in item prices)</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#143626] pt-2 border-t border-gray-100">
                  <span>Total Amount</span>
                  <span className="text-base text-[#143626] font-mono">₹{totalAmount}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white py-3 rounded-xl font-semibold text-xs tracking-wider uppercase transition shadow-lg flex items-center justify-center gap-2"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-full text-center text-xs font-semibold text-[#143626] hover:text-[#C59B27] py-1.5 transition"
                >
                  View Full Cart & Detailed Breakdown
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
