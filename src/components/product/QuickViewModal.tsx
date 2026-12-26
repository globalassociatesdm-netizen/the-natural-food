"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Star, Check, ShoppingBag, ShieldCheck, Heart, Sparkles, ArrowRight } from "lucide-react";
import { Product, ProductVariant } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const selectedVariant: ProductVariant =
    product.variants[selectedVariantIndex] || product.variants[0];

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[1000] overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" />

      <div className="relative bg-[#FAF8F5] rounded-3xl max-w-3xl w-full border border-[#D4AF37]/30 shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-gray-700 shadow-md transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Gallery Col */}
          <div className="p-6 bg-[#F4EFEA] flex flex-col justify-between">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-xs mb-3">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition ${
                      activeImageIndex === idx ? "border-[#2D6A4F]" : "border-transparent opacity-70"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Col */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2D6A4F] uppercase tracking-wider mb-1">
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.subcategory}</span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#143626] mb-2">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1 text-[#E6BE58]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-[#E6BE58]"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-700">{product.rating}</span>
                <span className="text-xs text-gray-400">({product.reviewCount} reviews)</span>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline gap-2 mb-4 bg-white p-3 rounded-2xl border border-gray-100">
                <span className="text-2xl font-extrabold font-mono text-[#143626]">
                  ₹{selectedVariant.price}
                </span>
                {selectedVariant.mrp > selectedVariant.price && (
                  <span className="text-sm text-gray-400 line-through font-mono">
                    ₹{selectedVariant.mrp}
                  </span>
                )}
                {selectedVariant.discountPercent > 0 && (
                  <span className="bg-[#D0473E] text-white text-[10px] font-bold px-2 py-0.5 rounded-full ml-auto">
                    Save {selectedVariant.discountPercent}%
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                {product.shortDescription}
              </p>

              {/* Pack Sizes */}
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Select Pack Size:
                </label>
                <div className="flex gap-2 flex-wrap">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantIndex(idx)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition ${
                        selectedVariantIndex === idx
                          ? "bg-[#143626] text-white border-[#143626] shadow-sm"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      {v.weight} - ₹{v.price}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <label className="text-xs font-semibold text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold font-mono">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(selectedVariant.stock, quantity + 1))}
                    className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 text-sm font-bold"
                  >
                    +
                  </button>
                </div>
                <span className="text-[11px] text-gray-500 font-mono">
                  {selectedVariant.stock > 0 ? `${selectedVariant.stock} in stock` : "Sold out"}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2 border-t border-gray-200">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={selectedVariant.stock <= 0}
                  className={`flex-1 py-3 rounded-2xl font-semibold text-xs tracking-wider uppercase transition shadow-md flex items-center justify-center gap-2 ${
                    isAdded
                      ? "bg-[#2D6A4F] text-white"
                      : selectedVariant.stock <= 0
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-[#143626] hover:bg-[#2D6A4F] text-white"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Added to Basket</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#E6BE58]" />
                      <span>Add to Basket</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-2xl border transition shadow-xs ${
                    inWishlist
                      ? "bg-[#D0473E] text-white border-[#D0473E]"
                      : "bg-white text-gray-700 border-gray-200 hover:text-red-500"
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? "fill-white" : ""}`} />
                </button>
              </div>

              <Link
                href={`/product/${product.slug}`}
                onClick={onClose}
                className="block text-center text-xs font-semibold text-[#2D6A4F] hover:text-[#143626] py-1.5 transition"
              >
                View Full Nutritional Details, Origin & Reviews →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
