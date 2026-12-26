"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  SlidersHorizontal,
  ChevronDown,
  X,
  Filter,
  Sparkles,
  Search,
  Check,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import ProductCard from "@/components/product/ProductCard";
import QuickViewModal from "@/components/product/QuickViewModal";
import { initialCategories } from "@/data/mockData";
import { useProducts } from "@/context/ProductContext";
import { Product } from "@/types";

function ShopContent() {
  const { products } = useProducts();
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category") || "all";
  const initialQueryParam = searchParams.get("q") || "";
  const initialSortParam = searchParams.get("sort") || "featured";

  const [selectedCategory, setSelectedCategory] = useState(initialCategoryParam);
  const [searchQuery, setSearchQuery] = useState(initialQueryParam);
  const [sortBy, setSortBy] = useState(initialSortParam);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Available dietary tags
  const dietaryOptions = [
    "Raw",
    "Roasted",
    "Salted",
    "Organic",
    "Gluten-Free",
    "Vegan",
    "High-Protein",
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (
        selectedCategory !== "all" &&
        product.categorySlug !== selectedCategory &&
        product.category.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.shortDescription.toLowerCase().includes(q) ||
          product.subcategory.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Price filter (based on default variant price)
      const currentPrice = product.variants[product.defaultVariantIndex || 0].price;
      if (currentPrice > maxPrice) return false;

      // In stock
      if (inStockOnly) {
        const hasStock = product.variants.some((v) => v.stock > 0);
        if (!hasStock) return false;
      }

      // Dietary tags
      if (selectedDietary.length > 0) {
        const hasAllDietary = selectedDietary.every((tag) =>
          product.dietaryTags?.includes(tag as any)
        );
        if (!hasAllDietary) return false;
      }

      return true;
    }).sort((a, b) => {
      const priceA = a.variants[a.defaultVariantIndex || 0].price;
      const priceB = b.variants[b.defaultVariantIndex || 0].price;

      if (sortBy === "price_asc") return priceA - priceB;
      if (sortBy === "price_desc") return priceB - priceA;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return b.isNewArrival ? 1 : -1;
      // Default: featured / popularity
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, sortBy, selectedDietary, maxPrice, inStockOnly]);

  const toggleDietaryTag = (tag: string) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSelectedDietary([]);
    setMaxPrice(3000);
    setInStockOnly(false);
  };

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
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Link href="/" className="hover:text-[#143626]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#143626]">Shop Catalogue</span>
            {selectedCategory !== "all" && (
              <>
                <span>/</span>
                <span className="capitalize font-semibold text-[#2D6A4F]">{selectedCategory.replace("-", " ")}</span>
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626]">
                All Harvests & Delicacies
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Showing {filteredProducts.length} natural selections from Coimbatore fulfillment center
              </p>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center justify-center gap-2 bg-[#143626] text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-sm w-full sm:w-auto"
            >
              <Filter className="w-4 h-4 text-[#E6BE58]" />
              <span>Filters & Categories</span>
            </button>
          </div>
        </div>

        {/* Layout Grid: Sidebar Filters + Products */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6">
            {/* Active Filters Clear Button */}
            {(selectedCategory !== "all" || selectedDietary.length > 0 || inStockOnly || maxPrice < 3000 || searchQuery) && (
              <div className="flex items-center justify-between p-3 bg-[#EBE5DF]/60 rounded-2xl border border-gray-200">
                <span className="text-xs font-semibold text-gray-700">Filters Active</span>
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-red-600 hover:underline"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Category Filter */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs">
              <h3 className="font-serif font-bold text-sm text-[#143626] mb-3">
                Categories
              </h3>
              <div className="space-y-1.5 text-xs">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left px-3 py-2 rounded-xl transition flex justify-between items-center ${
                    selectedCategory === "all"
                      ? "bg-[#143626] text-white font-semibold"
                      : "text-gray-700 hover:bg-[#FAF8F5]"
                  }`}
                >
                  <span>All Categories</span>
                  <span>{products.length}</span>
                </button>
                {initialCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition flex justify-between items-center ${
                      selectedCategory === cat.slug
                        ? "bg-[#143626] text-white font-semibold"
                        : "text-gray-700 hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span>{cat.itemCount}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Slider */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-serif font-bold text-sm text-[#143626]">
                  Max Price
                </h3>
                <span className="text-xs font-bold font-mono text-[#2D6A4F]">
                  ₹{maxPrice}
                </span>
              </div>
              <input
                type="range"
                min="150"
                max="3000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#2D6A4F] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>₹150</span>
                <span>₹3,000+</span>
              </div>
            </div>

            {/* Dietary Tags */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs">
              <h3 className="font-serif font-bold text-sm text-[#143626] mb-3">
                Dietary & Preparation
              </h3>
              <div className="space-y-2 text-xs">
                {dietaryOptions.map((tag) => {
                  const isChecked = selectedDietary.includes(tag);
                  return (
                    <label
                      key={tag}
                      className="flex items-center gap-2.5 cursor-pointer text-gray-700 hover:text-[#143626]"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDietaryTag(tag)}
                        className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                      />
                      <span>{tag}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* In Stock Only */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs">
              <label className="flex items-center justify-between cursor-pointer text-xs font-semibold text-gray-700">
                <span>In Stock Only</span>
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                />
              </label>
            </div>
          </aside>

          {/* Product Grid Area */}
          <section className="lg:col-span-3">
            {/* Top Toolbar (Search within + Sorting) */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by name..."
                  className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#2D6A4F]"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end text-xs">
                <span className="text-gray-500 font-medium">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-1.5 text-xs text-[#143626] font-semibold focus:outline-none focus:border-[#2D6A4F]"
                >
                  <option value="featured">Featured / Best Sellers</option>
                  <option value="newest">New Arrivals</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mx-auto mb-4">
                  <SlidersHorizontal className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#143626] mb-2">
                  No matching dry fruits found
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
                  Try adjusting your price range, dietary filters, or clearing search keywords.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-[#143626] text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-[#2D6A4F] transition shadow-md"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[1000] lg:hidden">
          <div
            onClick={() => setIsMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="absolute inset-y-0 right-0 w-4/5 max-w-sm bg-[#FAF8F5] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200 mb-4">
                <h3 className="font-serif font-bold text-lg text-[#143626]">
                  Filter Harvests
                </h3>
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="text-gray-500 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Category */}
              <div className="mb-6">
                <h4 className="font-bold text-xs uppercase text-gray-600 mb-2">
                  Category
                </h4>
                <div className="space-y-1 text-xs">
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setIsMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg ${
                      selectedCategory === "all" ? "bg-[#143626] text-white font-bold" : "text-gray-700"
                    }`}
                  >
                    All Categories
                  </button>
                  {initialCategories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCategory(c.slug);
                        setIsMobileFiltersOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg ${
                        selectedCategory === c.slug ? "bg-[#143626] text-white font-bold" : "text-gray-700"
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Price */}
              <div className="mb-6">
                <h4 className="font-bold text-xs uppercase text-gray-600 mb-2">
                  Max Price: ₹{maxPrice}
                </h4>
                <input
                  type="range"
                  min="150"
                  max="3000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#2D6A4F]"
                />
              </div>

              {/* Mobile Dietary */}
              <div className="mb-6">
                <h4 className="font-bold text-xs uppercase text-gray-600 mb-2">
                  Dietary Tags
                </h4>
                <div className="space-y-2 text-xs">
                  {dietaryOptions.map((t) => (
                    <label key={t} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedDietary.includes(t)}
                        onChange={() => toggleDietaryTag(t)}
                        className="rounded text-[#2D6A4F]"
                      />
                      <span>{t}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full bg-[#143626] text-white py-3 rounded-full font-bold text-xs uppercase"
              >
                Apply & View ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center text-sm font-semibold text-[#143626]">Loading Harvest Catalogue...</div>}>
      <ShopContent />
    </Suspense>
  );
}
