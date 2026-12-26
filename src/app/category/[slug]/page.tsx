"use client";

import React, { useState, useEffect, use, Suspense } from "react";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import ProductCard from "@/components/product/ProductCard";
import QuickViewModal from "@/components/product/QuickViewModal";
import { initialCategories } from "@/data/mockData";
import { useProducts } from "@/context/ProductContext";
import { Product } from "@/types";

function CategoryContent({ slug }: { slug: string }) {
  const { products } = useProducts();
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product");
  const subParam = searchParams.get("sub");

  const category = initialCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const productGroups = category.products || [];

  const matchedGroupFromParam = productParam
    ? productGroups.find(
        (g) => g.slug === productParam || g.name.toLowerCase() === productParam.toLowerCase()
      )?.name || null
    : null;

  const matchedSubFromParam =
    matchedGroupFromParam && subParam
      ? productGroups
          .find((g) => g.name === matchedGroupFromParam)
          ?.subProducts.find(
            (s) => s.slug === subParam || s.name.toLowerCase() === subParam.toLowerCase()
          )?.name || null
      : null;

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProductGroup, setSelectedProductGroup] = useState<string | null>(
    matchedGroupFromParam
  );
  const [selectedSubProduct, setSelectedSubProduct] = useState<string | null>(
    matchedSubFromParam
  );

  // Sync URL query params (?product=...&sub=...) whenever navigation changes
  useEffect(() => {
    const grp = productParam
      ? productGroups.find(
          (g) => g.slug === productParam || g.name.toLowerCase() === productParam.toLowerCase()
        )?.name || null
      : null;
    setSelectedProductGroup(grp);

    if (grp && subParam) {
      const sub =
        productGroups
          .find((g) => g.name === grp)
          ?.subProducts.find(
            (s) => s.slug === subParam || s.name.toLowerCase() === subParam.toLowerCase()
          )?.name || null;
      setSelectedSubProduct(sub);
    } else {
      setSelectedSubProduct(null);
    }
  }, [productParam, subParam, slug]);

  const activeGroupObj = selectedProductGroup
    ? productGroups.find((g) => g.name === selectedProductGroup)
    : undefined;

  const categoryProducts = products
    .filter((p) => p.categorySlug === slug)
    .filter((p) =>
      selectedProductGroup ? p.subcategory === selectedProductGroup : true
    )
    .filter((p) =>
      selectedSubProduct ? p.subProduct === selectedSubProduct : true
    )
    .sort((a, b) => {
      const priceA = a.variants[a.defaultVariantIndex || 0].price;
      const priceB = b.variants[b.defaultVariantIndex || 0].price;
      if (sortBy === "price_asc") return priceA - priceB;
      if (sortBy === "price_desc") return priceB - priceA;
      if (sortBy === "rating") return b.rating - a.rating;
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />
      <CartDrawer />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <main className="flex-1">
        {/* Category Hero Banner */}
        <section className="relative bg-gradient-to-r from-[#0B2318] to-[#1B4332] text-white py-12 sm:py-16 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2318] via-transparent to-black/30" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs text-gray-300 mb-4 flex-wrap">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-white">
                Shop
              </Link>
              <span>/</span>
              <button
                onClick={() => {
                  setSelectedProductGroup(null);
                  setSelectedSubProduct(null);
                }}
                className="font-semibold text-[#E6BE58] hover:underline"
              >
                {category.name}
              </button>
              {selectedProductGroup && (
                <>
                  <span>/</span>
                  <button
                    onClick={() => setSelectedSubProduct(null)}
                    className="font-semibold text-white hover:underline"
                  >
                    {selectedProductGroup}
                  </button>
                </>
              )}
              {selectedSubProduct && (
                <>
                  <span>/</span>
                  <span className="font-semibold text-[#E6BE58]">
                    {selectedSubProduct}
                  </span>
                </>
              )}
            </div>

            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 bg-[#2D6A4F]/60 text-[#D8F3DC] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 border border-[#52B788]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#E6BE58]" />
                {category.tagline}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white mb-3">
                {selectedSubProduct
                  ? `${selectedProductGroup} — ${selectedSubProduct}`
                  : selectedProductGroup || category.name}
              </h1>
              <p className="text-sm text-gray-200 leading-relaxed font-light">
                {category.description}
              </p>
            </div>
          </div>
        </section>

        {/* Category Products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Tier 1: Product Filter Pills (Excel "Product" column) */}
          {productGroups.length > 0 && (
            <div className="mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Products in {category.name}
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    setSelectedProductGroup(null);
                    setSelectedSubProduct(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                    selectedProductGroup === null
                      ? "bg-[#143626] text-[#E6BE58] shadow-sm"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-[#143626] hover:text-[#143626]"
                  }`}
                >
                  All {category.name}
                </button>
                {productGroups.map((grp) => (
                  <button
                    key={grp.slug}
                    onClick={() => {
                      const nextGroup =
                        selectedProductGroup === grp.name ? null : grp.name;
                      setSelectedProductGroup(nextGroup);
                      setSelectedSubProduct(null);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                      selectedProductGroup === grp.name
                        ? "bg-[#143626] text-[#E6BE58] shadow-sm"
                        : "bg-white text-gray-600 border border-gray-200 hover:border-[#143626] hover:text-[#143626]"
                    }`}
                  >
                    <span>{grp.name}</span>
                    {grp.itemCount !== undefined && (
                      <span className="text-[10px] opacity-75">
                        ({grp.itemCount})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tier 2: Sub Product Filter Pills (Excel "Sub Product" column) */}
          {activeGroupObj && activeGroupObj.subProducts.length > 0 && (
            <div className="mb-8 p-4 rounded-2xl bg-white border border-[#D4AF37]/30 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F] block mb-2.5">
                {activeGroupObj.name} Varieties (Sub Products)
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setSelectedSubProduct(null)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                    selectedSubProduct === null
                      ? "bg-[#D4AF37] text-[#0B2318] font-bold shadow-xs"
                      : "bg-[#FAF8F5] text-gray-700 border border-gray-200 hover:border-[#D4AF37]"
                  }`}
                >
                  All {activeGroupObj.name}
                </button>
                {activeGroupObj.subProducts.map((sub) => (
                  <button
                    key={sub.slug}
                    onClick={() =>
                      setSelectedSubProduct(
                        selectedSubProduct === sub.name ? null : sub.name
                      )
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                      selectedSubProduct === sub.name
                        ? "bg-[#D4AF37] text-[#0B2318] font-bold shadow-xs"
                        : "bg-[#FAF8F5] text-gray-700 border border-gray-200 hover:border-[#D4AF37]"
                    }`}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Controls Bar */}
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200 mt-4">
            <span className="text-xs font-semibold text-gray-600">
              Showing {categoryProducts.length} items in{" "}
              {selectedSubProduct || selectedProductGroup || category.name}
            </span>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-xs text-[#143626] font-semibold focus:outline-none"
              >
                <option value="featured">Featured / Bestsellers</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>

          {/* Sibling Categories Bar */}
          <div className="mt-20 pt-10 border-t border-gray-200">
            <h3 className="font-serif text-xl font-bold text-[#143626] mb-6">
              Explore Other Natural Harvests
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {initialCategories
                .filter((c) => c.slug !== slug)
                .map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/category/${cat.slug}`}
                    className="p-4 rounded-2xl bg-white border border-gray-100 shadow-xs hover:shadow-md hover:border-[#D4AF37]/40 transition group"
                  >
                    <h4 className="font-serif font-bold text-sm text-[#143626] group-hover:text-[#2D6A4F] transition">
                      {cat.name}
                    </h4>
                    <span className="text-[11px] text-gray-500 mt-1 block">
                      {cat.itemCount} items →
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center text-sm font-semibold text-[#143626]">
          Loading Category...
        </div>
      }
    >
      <CategoryContent slug={resolvedParams.slug} />
    </Suspense>
  );
}
