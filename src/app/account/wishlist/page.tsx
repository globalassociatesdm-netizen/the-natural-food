"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import ProductCard from "@/components/product/ProductCard";
import QuickViewModal from "@/components/product/QuickViewModal";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/types";

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />
      <CartDrawer />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <Link href="/account" className="hover:text-[#143626]">Account</Link>
          <span>/</span>
          <span className="font-semibold text-[#143626]">Saved Wishlist</span>
        </div>

        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#143626]">
              Your Saved Favorites ({wishlist.length})
            </h1>
            <p className="text-xs text-gray-600 mt-1">
              Items you&apos;ve bookmarked for your next healthy harvest order.
            </p>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center max-w-md mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#143626] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Tap the heart icon on any dry fruit, seed, or gift box to save it here.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#143626] text-white px-6 py-2.5 rounded-full text-xs font-semibold shadow-md"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
