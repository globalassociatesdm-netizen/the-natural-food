"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Eye, ShoppingBag, Star, Sparkles, Check } from "lucide-react";
import { Product, ProductVariant } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(
    product.defaultVariantIndex || 0
  );
  const [isAdded, setIsAdded] = useState(false);

  const selectedVariant: ProductVariant =
    product.variants[selectedVariantIndex] || product.variants[0];

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedVariant, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  return (
    <div className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#D4AF37]/40 transition-all duration-300 h-full flex flex-col justify-between">
      
      {/* 1. Standardized Uniform Image Area (Exact Square on all devices) */}
      <div className="relative aspect-square w-full bg-[#F4EFEA] overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0] || "/images/logo.webp"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          />
        </Link>

        {/* Badges (Bestseller & Discount) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isBestSeller && (
            <span className="bg-[#143626] text-[#E6BE58] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md border border-[#D4AF37]/30 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              Bestseller
            </span>
          )}
          {selectedVariant.discountPercent > 0 && (
            <span className="bg-[#D0473E] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-md">
              {selectedVariant.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`p-2 rounded-full backdrop-blur-md shadow-md transition ${
              inWishlist
                ? "bg-[#D0473E] text-white"
                : "bg-white/85 text-gray-700 hover:text-red-500 hover:bg-white"
            }`}
            aria-label="Save to wishlist"
          >
            <Heart className={`w-4 h-4 ${inWishlist ? "fill-white" : ""}`} />
          </button>

          {onQuickView && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView(product);
              }}
              className="p-2 rounded-full bg-white/85 text-gray-700 hover:text-[#143626] hover:bg-white backdrop-blur-md shadow-md transition opacity-0 group-hover:opacity-100"
              aria-label="Quick preview"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Content Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-[11px] font-semibold text-[#2D6A4F] uppercase tracking-wider line-clamp-1">
              {product.category} • {product.subcategory}
            </span>
            <div className="flex items-center gap-1 text-gray-600 font-semibold text-[11px]">
              <Star className="w-3 h-3 text-[#E6BE58] fill-[#E6BE58]" />
              <span>{product.rating}</span>
              <span className="text-gray-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <Link href={`/product/${product.slug}`} className="block group-hover:text-[#2D6A4F] transition">
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#143626] line-clamp-1 leading-snug">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed h-[32px]">
            {product.shortDescription}
          </p>
        </div>

        {/* 3. Bottom Variant Row & Pricing (Fixed Height for Pixel-Perfect Grid Uniformity) */}
        <div className="mt-4 pt-3 border-t border-gray-100">
          
          {/* Variant Selector Pills with Fixed Height */}
          <div className="min-h-[28px] flex items-center gap-1.5 mb-3 flex-wrap">
            {product.variants.map((v, idx) => (
              <button
                key={v.id}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedVariantIndex(idx);
                }}
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-md transition ${
                  selectedVariantIndex === idx
                    ? "bg-[#143626] text-white shadow-xs"
                    : "bg-[#F4EFEA] text-gray-700 hover:bg-gray-200"
                }`}
              >
                {v.weight}
              </button>
            ))}
          </div>

          {/* Pricing & Add to Cart */}
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-base sm:text-lg font-extrabold text-[#143626] font-mono">
                  ₹{selectedVariant.price}
                </span>
                {selectedVariant.mrp > selectedVariant.price && (
                  <span className="text-xs text-gray-400 line-through font-mono">
                    ₹{selectedVariant.mrp}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className={`p-2.5 sm:px-3 sm:py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95 ${
                isAdded
                  ? "bg-emerald-700 text-white"
                  : "bg-[#143626] text-white hover:bg-[#2D6A4F]"
              }`}
              aria-label="Add to Cart"
            >
              {isAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Add</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
