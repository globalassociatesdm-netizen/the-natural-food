"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import {
  Star,
  Check,
  ShoppingBag,
  Heart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  MapPin,
  Leaf,
  Clock,
  ArrowRight,
  Boxes,
  Plus,
  Minus,
  MessageSquare,
  Share2,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import ProductViewer3D from "@/components/3d/ProductViewer3D";
import ProductCard from "@/components/product/ProductCard";
import QuickViewModal from "@/components/product/QuickViewModal";
import { useProducts } from "@/context/ProductContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useNotification } from "@/context/NotificationContext";
import { Product, ProductVariant, Review } from "@/types";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const router = useRouter();
  const { products } = useProducts();

  const product = products.find((p) => p.slug === slug);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useNotification();

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(
    product?.defaultVariantIndex || 0
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [is3DView, setIs3DView] = useState(false);
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"description" | "nutrition" | "origin" | "reviews">("description");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Review form state
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState("");
  const [reviewsList, setReviewsList] = useState<Review[]>(product?.reviews || []);

  if (!product) {
    notFound();
  }

  const selectedVariant: ProductVariant =
    product.variants[selectedVariantIndex] || product.variants[0];

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity);
    router.push("/checkout");
  };

  const checkPincodeServiceability = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      setPincodeResult("Please enter a valid 6-digit Indian PIN code.");
      return;
    }
    if (pincode.startsWith("641")) {
      setPincodeResult("✓ Coimbatore Local Hub: Same-Day / Next-Day Delivery available!");
    } else if (pincode.startsWith("600") || pincode.startsWith("560")) {
      setPincodeResult("✓ Express South Corridor: Delivery in 24 - 48 Hours via BlueDart Air.");
    } else {
      setPincodeResult("✓ Serviceable across India: Standard Delivery in 2 - 4 Business Days.");
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;

    const newRev: Review = {
      id: "rev-" + Date.now(),
      customerName: reviewerName,
      rating: reviewerRating,
      date: new Date().toISOString().split("T")[0],
      comment: reviewerComment,
      verifiedPurchase: true,
      source: "Website",
    };

    setReviewsList((prev) => [newRev, ...prev]);
    setReviewerName("");
    setReviewerComment("");
    showToast({
      type: "success",
      title: "Review Submitted",
      message: "Thank you for your feedback! Your review is now visible.",
    });
  };

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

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
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#143626]">Shop</Link>
          <span>/</span>
          <Link href={`/category/${product.categorySlug}`} className="hover:text-[#143626]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#143626] truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Product Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mb-16">
          {/* Left Column: Visual Media & 3D Interactive Viewer */}
          <div className="space-y-4">
            {/* 3D vs 2D Photo Toggle Button */}
            <div className="flex justify-end items-center gap-2">
              <button
                onClick={() => setIs3DView(false)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  !is3DView
                    ? "bg-[#143626] text-white shadow-xs"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                Photo Gallery
              </button>
              <button
                onClick={() => setIs3DView(true)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1.5 ${
                  is3DView
                    ? "bg-[#C59B27] text-white shadow-xs"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>360° 3D Pack</span>
              </button>
            </div>

            {is3DView ? (
              <ProductViewer3D
                productName={product.name}
                category={product.category}
              />
            ) : (
              <div className="space-y-4">
                {/* Main Hero Photo */}
                <div className="relative aspect-square rounded-3xl bg-[#F4EFEA] overflow-hidden border border-gray-100 shadow-sm">
                  <img
                    src={product.images[activeImageIndex] || product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition duration-500"
                  />
                  {product.isBestSeller && (
                    <span className="absolute top-4 left-4 bg-[#143626] text-[#E6BE58] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md border border-[#D4AF37]/30">
                      Bestseller
                    </span>
                  )}
                </div>

                {/* Thumbnail Strip */}
                {product.images.length > 1 && (
                  <div className="flex gap-3">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-20 h-20 rounded-2xl overflow-hidden border-2 bg-white transition ${
                          activeImageIndex === idx
                            ? "border-[#2D6A4F] shadow-md"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Pricing, Variant Selection & Actions */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category & SKU */}
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span className="font-semibold text-[#2D6A4F] uppercase tracking-wider">
                  {product.category} • {product.subcategory}
                </span>
                <span className="font-mono text-gray-400">SKU: {selectedVariant.sku}</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#143626] mb-3 leading-tight">
                {product.name}
              </h1>

              {/* Star Rating & Reviews */}
              <div className="flex items-center gap-3 mb-6">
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
                <span className="text-xs font-bold text-gray-800">{product.rating}</span>
                <span className="text-xs text-gray-400">•</span>
                <a
                  href="#reviews"
                  onClick={() => setActiveTab("reviews")}
                  className="text-xs text-[#2D6A4F] font-semibold hover:underline"
                >
                  {reviewsList.length} Customer Reviews
                </a>
              </div>

              {/* Price Banner Card */}
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#143626]">
                    ₹{selectedVariant.price}
                  </span>
                  {selectedVariant.mrp > selectedVariant.price && (
                    <>
                      <span className="text-base text-gray-400 line-through font-mono">
                        ₹{selectedVariant.mrp}
                      </span>
                      <span className="bg-[#D0473E] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                        Save ₹{selectedVariant.mrp - selectedVariant.price} ({selectedVariant.discountPercent}%)
                      </span>
                    </>
                  )}
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  Inclusive of all taxes (5% GST). Delivery: ₹100 up to 1 kg (+₹50 per extra 500g).
                </p>
              </div>

              {/* Pack Size Variants */}
              <div className="mb-6">
                <label className="text-xs font-bold text-[#143626] uppercase tracking-wider block mb-2">
                  Select Pack Size:
                </label>
                <div className="flex gap-2.5 flex-wrap">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantIndex(idx)}
                      className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-0.5 ${
                        selectedVariantIndex === idx
                          ? "bg-[#143626] text-white border-[#143626] shadow-md scale-102"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <span>{v.weight}</span>
                      <span className="font-mono text-[11px] opacity-90">₹{v.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock Status Indicator */}
              <div className="mb-6 flex items-center gap-2 text-xs">
                {selectedVariant.stock > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-[#2D6A4F] font-semibold bg-[#D8F3DC] px-3 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" />
                    In Stock ({selectedVariant.stock} units available at Coimbatore hub)
                  </span>
                ) : (
                  <span className="text-red-600 font-semibold bg-red-50 px-3 py-1 rounded-full">
                    Out of Stock - Backordering Soon
                  </span>
                )}
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="space-y-3 mb-8">
                <div className="flex gap-3">
                  {/* Quantity Modifier */}
                  <div className="flex items-center border border-gray-300 rounded-2xl overflow-hidden bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-3 text-gray-600 hover:bg-gray-100 transition font-bold"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-bold font-mono text-gray-800">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(selectedVariant.stock, quantity + 1))}
                      className="px-3.5 py-3 text-gray-600 hover:bg-gray-100 transition font-bold"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={handleAddToCart}
                    disabled={selectedVariant.stock <= 0}
                    className="flex-1 bg-[#143626] hover:bg-[#2D6A4F] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-300"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#E6BE58]" />
                    <span>Add to Basket</span>
                  </button>

                  {/* Wishlist toggle */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`p-3.5 rounded-2xl border transition shadow-xs ${
                      inWishlist
                        ? "bg-[#D0473E] text-white border-[#D0473E]"
                        : "bg-white text-gray-700 border-gray-200 hover:text-red-500"
                    }`}
                    aria-label="Wishlist toggle"
                  >
                    <Heart className={`w-5 h-5 ${inWishlist ? "fill-white" : ""}`} />
                  </button>
                </div>

                {/* Instant Buy Now Button */}
                <button
                  onClick={handleBuyNow}
                  disabled={selectedVariant.stock <= 0}
                  className="w-full bg-[#D4AF37] hover:bg-[#E6BE58] text-[#0B2318] py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-300"
                >
                  <span>Buy Now • Express Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Delivery PIN Code Checker */}
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs mb-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-800 mb-2">
                  <MapPin className="w-4 h-4 text-[#2D6A4F]" />
                  <span>Check Delivery Date & Serviceability</span>
                </div>
                <form onSubmit={checkPincodeServiceability} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 6-digit PIN code (e.g. 641002)"
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#2D6A4F]"
                  />
                  <button
                    type="submit"
                    className="bg-[#143626] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#2D6A4F] transition"
                  >
                    Check
                  </button>
                </form>
                {pincodeResult && (
                  <p className="text-xs text-[#2D6A4F] font-semibold mt-2.5 bg-[#D8F3DC]/40 p-2 rounded-lg">
                    {pincodeResult}
                  </p>
                )}
              </div>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200 text-center text-[11px] text-gray-600">
              <div className="p-2 bg-white rounded-xl border border-gray-100">
                <Leaf className="w-4 h-4 text-[#52B788] mx-auto mb-1" />
                <span>100% Raw & Pure</span>
              </div>
              <div className="p-2 bg-white rounded-xl border border-gray-100">
                <Clock className="w-4 h-4 text-[#E6BE58] mx-auto mb-1" />
                <span>Nitrogen Sealed</span>
              </div>
              <div className="p-2 bg-white rounded-xl border border-gray-100">
                <Truck className="w-4 h-4 text-[#52B788] mx-auto mb-1" />
                <span>Dispatched in 24h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Description, Nutrition Facts, Origin & Storage, Customer Reviews */}
        <section id="reviews" className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-16">
          {/* Tabs Bar */}
          <div className="flex border-b border-gray-100 overflow-x-auto bg-[#FAF8F5]">
            <button
              onClick={() => setActiveTab("description")}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider transition border-b-2 whitespace-nowrap ${
                activeTab === "description"
                  ? "border-[#143626] text-[#143626] bg-white"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              Description & Quality
            </button>
            <button
              onClick={() => setActiveTab("nutrition")}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider transition border-b-2 whitespace-nowrap ${
                activeTab === "nutrition"
                  ? "border-[#143626] text-[#143626] bg-white"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              Nutritional Facts
            </button>
            <button
              onClick={() => setActiveTab("origin")}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider transition border-b-2 whitespace-nowrap ${
                activeTab === "origin"
                  ? "border-[#143626] text-[#143626] bg-white"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              Origin & Storage
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider transition border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === "reviews"
                  ? "border-[#143626] text-[#143626] bg-white"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <span>Customer Reviews ({reviewsList.length})</span>
            </button>
          </div>

          <div className="p-6 sm:p-10">
            {activeTab === "description" && (
              <div className="max-w-3xl space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                <h3 className="font-serif text-lg font-bold text-[#143626]">
                  Nature’s Wholesome Integrity
                </h3>
                <p>{product.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h4 className="font-bold text-xs uppercase text-gray-800 mb-2">
                    Ingredients:
                  </h4>
                  <p className="text-gray-600">{product.ingredients.join(", ")}</p>
                </div>
                <div className="pt-2">
                  <h4 className="font-bold text-xs uppercase text-gray-800 mb-2">
                    Allergen Advice:
                  </h4>
                  <p className="text-gray-600">{product.allergens}</p>
                </div>
              </div>
            )}

            {activeTab === "nutrition" && (
              <div className="max-w-2xl">
                <h3 className="font-serif text-lg font-bold text-[#143626] mb-4">
                  Nutritional Values (Approximate per {product.nutrition.servingSize} serving)
                </h3>
                <div className="rounded-2xl border border-gray-200 overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-[#FAF8F5] text-gray-700 uppercase font-bold text-[10px]">
                      <tr>
                        <th className="p-3">Nutrient</th>
                        <th className="p-3 text-right">Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-600">
                      <tr>
                        <td className="p-3 font-semibold">Energy / Calories</td>
                        <td className="p-3 text-right font-mono font-bold text-[#143626]">{product.nutrition.calories} kcal</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Plant Protein</td>
                        <td className="p-3 text-right font-mono">{product.nutrition.protein} g</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Total Healthy Fats</td>
                        <td className="p-3 text-right font-mono">{product.nutrition.healthyFats} g</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Total Carbohydrates</td>
                        <td className="p-3 text-right font-mono">{product.nutrition.carbohydrates} g</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Dietary Fiber</td>
                        <td className="p-3 text-right font-mono">{product.nutrition.dietaryFiber} g</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold">Sodium</td>
                        <td className="p-3 text-right font-mono">{product.nutrition.sodium} mg</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "origin" && (
              <div className="max-w-2xl space-y-4 text-xs sm:text-sm text-gray-700">
                <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-gray-100 space-y-3">
                  <div>
                    <span className="font-bold text-gray-800 block text-xs uppercase">Country of Origin:</span>
                    <span className="text-gray-600">{product.origin}</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-800 block text-xs uppercase">Packed & Marketed By:</span>
                    <span className="text-gray-600">
                      The Natural Food, 5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002.
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-800 block text-xs uppercase">Shelf Life:</span>
                    <span className="text-gray-600">{product.shelfLife}</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-800 block text-xs uppercase">Storage Advice:</span>
                    <span className="text-gray-600">{product.storageInstructions}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-8">
                {/* Rating Overview */}
                <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-[#FAF8F5] rounded-3xl border border-gray-100">
                  <div className="text-center sm:text-left">
                    <span className="font-serif text-5xl font-extrabold text-[#143626]">
                      {product.rating}
                    </span>
                    <div className="flex items-center gap-1 text-[#E6BE58] my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#E6BE58]" />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">Based on {reviewsList.length} verified ratings</span>
                  </div>
                  <div className="flex-1 w-full border-t sm:border-t-0 sm:border-l border-gray-200 sm:pl-6 text-xs text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>5 Star Reviews</span>
                      <span className="font-mono font-bold">92%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>4 Star Reviews</span>
                      <span className="font-mono font-bold">8%</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>3 Star or below</span>
                      <span className="font-mono">0%</span>
                    </div>
                  </div>
                </div>

                {/* Review Form */}
                <form onSubmit={handleAddReview} className="bg-white p-6 rounded-3xl border border-gray-200 space-y-4">
                  <h4 className="font-serif font-bold text-sm text-[#143626]">
                    Write a Verified Review
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="e.g. Ananya Raman"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1">Rating</label>
                      <select
                        value={reviewerRating}
                        onChange={(e) => setReviewerRating(Number(e.target.value))}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#143626] focus:outline-none focus:border-[#2D6A4F]"
                      >
                        <option value={5}>5 Stars - Outstanding Crunch & Quality</option>
                        <option value={4}>4 Stars - Very Good</option>
                        <option value={3}>3 Stars - Average</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Your Experience</label>
                    <textarea
                      required
                      rows={3}
                      value={reviewerComment}
                      onChange={(e) => setReviewerComment(e.target.value)}
                      placeholder="Share details about the packaging, taste, freshness, and delivery..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-6 py-2.5 rounded-full text-xs font-semibold transition"
                  >
                    Post Review
                  </button>
                </form>

                {/* Review Items */}
                <div className="space-y-4">
                  {reviewsList.map((rev) => (
                    <div key={rev.id} className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-100">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-[#143626]">{rev.customerName}</span>
                          {rev.verifiedPurchase && (
                            <span className="bg-[#D8F3DC] text-[#2D6A4F] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              Verified Buyer
                            </span>
                          )}
                          {rev.source === "Google" && (
                            <span className="text-[10px] text-gray-400">via Google Reviews</span>
                          )}
                        </div>
                        <span className="text-[11px] text-gray-400 font-mono">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#E6BE58] mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating ? "fill-[#E6BE58]" : "fill-gray-200 text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-gray-700 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="mb-12">
            <h3 className="font-serif text-2xl font-bold text-[#143626] mb-6">
              You May Also Savor
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
