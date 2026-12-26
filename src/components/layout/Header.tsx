"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  ArrowRight,
  MapPin,
  Check,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useProducts } from "@/context/ProductContext";
import { initialCategories } from "@/data/mockData";
import { CategoryProductGroup, Product } from "@/types";

export interface MenuItem {
  label: string;
  slug: string;
  icon: string;
  href: string;
  products: CategoryProductGroup[];
  subcategories: { name: string; href: string }[];
}

const CATEGORY_ICONS: Record<string, string> = {
  "dry-fruits": "🫐",
  nuts: "🌰",
  "kitchen-special": "🌿",
  "super-seeds": "🌱",
  "healthy-mix": "🥣",
};

export const USER_MENU_ITEMS: MenuItem[] = initialCategories.map((cat) => ({
  label: cat.name,
  slug: cat.slug,
  icon: CATEGORY_ICONS[cat.slug] || "✨",
  href: `/category/${cat.slug}`,
  products: cat.products || [],
  subcategories: (cat.products || []).map((prod) => ({
    name: prod.name,
    href: `/category/${cat.slug}?product=${prod.slug}`,
  })),
}));

export default function Header() {
  const { itemCount, subtotal, setIsCartDrawerOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { customer, customerLogout, adminUser } = useAuth();
  const { products } = useProducts();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSearchCat, setSelectedSearchCat] = useState("All Categories");
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [activeDropdownIndex, setActiveDropdownIndex] = useState<number | null>(null);
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState<number | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Search filter across Category, Product, and Sub Product
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const matches = products.filter((p) => {
      const matchesText =
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        (p.subProduct && p.subProduct.toLowerCase().includes(q)) ||
        p.shortDescription.toLowerCase().includes(q);

      if (selectedSearchCat === "All Categories") return matchesText;
      return matchesText && p.category.toLowerCase() === selectedSearchCat.toLowerCase();
    });
    setSearchResults(matches.slice(0, 8));
  }, [products, searchQuery, selectedSearchCat]);

  // Click outside to close search
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
        setIsCatDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeCategoryMenu =
    activeDropdownIndex !== null ? USER_MENU_ITEMS[activeDropdownIndex] : null;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      {/* 1. Main Brand & Search Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-[#143626] hover:text-[#C59B27] transition"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo (Left) */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="relative h-11 w-44 sm:h-12 sm:w-48 flex items-center">
              <img
                src="/images/logo.webp"
                alt="The Natural Food - Coimbatore"
                className="max-h-full max-w-full object-contain drop-shadow-xs transition transform group-hover:scale-[1.02]"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
              <div className="hidden group-only:flex flex-col">
                <span className="font-serif text-lg font-bold text-[#143626] tracking-tight">
                  THE NATURAL FOOD
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#C59B27] font-semibold">
                  Pure • Fresh • Coimbatore
                </span>
              </div>
            </div>
          </Link>

          {/* Center Search Bar with "All Categories" Dropdown */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-2xl relative mx-4">
            <div className="relative w-full flex items-center bg-white border-2 border-gray-200 hover:border-[#143626] focus-within:border-[#143626] rounded-full shadow-xs transition-colors overflow-hidden">
              {/* Category Dropdown Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsCatDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 bg-gray-50/80 hover:bg-gray-100 text-xs font-semibold text-gray-700 border-r border-gray-200 transition whitespace-nowrap"
                >
                  <span>{selectedSearchCat}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </button>

                {isCatDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1.5 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSearchCat("All Categories");
                        setIsCatDropdownOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-gray-50 font-medium text-gray-700"
                    >
                      All Categories
                    </button>
                    {USER_MENU_ITEMS.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedSearchCat(item.label);
                          setIsCatDropdownOpen(false);
                        }}
                        className="w-full text-left px-3.5 py-1.5 hover:bg-gray-50 font-medium text-gray-700 flex items-center justify-between"
                      >
                        <span>
                          {item.icon} {item.label}
                        </span>
                        {selectedSearchCat === item.label && (
                          <Check className="w-3 h-3 text-[#143626]" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Text Input */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                placeholder="Search dry fruits, nuts, millets, whole spices, super seeds..."
                className="w-full bg-transparent px-4 py-2.5 text-xs sm:text-sm text-[#171C19] placeholder:text-gray-400 focus:outline-none"
              />

              {/* Clear button */}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="px-2 text-gray-400 hover:text-gray-600 text-xs"
                >
                  Clear
                </button>
              )}

              {/* Search Submit Button */}
              <button
                type="button"
                className="px-4 py-2.5 text-gray-600 hover:text-[#143626] transition flex items-center justify-center"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Live Autocomplete Dropdown */}
            {isSearchOpen && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-in fade-in duration-200">
                <div className="p-3 bg-gray-50 border-b border-gray-100 flex justify-between items-center text-[11px] text-gray-500 font-semibold uppercase tracking-wider">
                  <span>Found {searchResults.length} Products</span>
                  <Link
                    href={`/shop?q=${encodeURIComponent(searchQuery)}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="text-[#2D6A4F] hover:underline"
                  >
                    View All Results →
                  </Link>
                </div>
                <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                  {searchResults.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/product/${prod.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 transition group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xs font-semibold text-[#143626] group-hover:text-[#C59B27] transition line-clamp-1">
                          {prod.name}
                        </h4>
                        <span className="text-[10px] text-gray-500">
                          {prod.category} • {prod.subcategory} • {prod.variants[0]?.weight}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-[#143626]">
                          ₹{prod.variants[0]?.price}
                        </span>
                        {prod.variants[0]?.mrp > prod.variants[0]?.price && (
                          <span className="text-[10px] text-gray-400 line-through block">
                            ₹{prod.variants[0]?.mrp}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Icons Right */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Store / Location Indicator */}
            <div className="hidden xl:flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
              <MapPin className="w-3.5 h-3.5 text-[#143626]" />
              <div className="flex flex-col text-[10px] leading-tight">
                <span className="text-gray-400">Deliver to</span>
                <span className="font-bold text-[#143626]">Coimbatore 641002</span>
              </div>
            </div>

            {/* Account Menu */}
            <div className="relative">
              <button
                onClick={() => setIsAccountMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 p-2 rounded-full text-gray-700 hover:text-[#143626] transition"
                aria-label="Account Menu"
              >
                <User className="w-5 h-5" />
                <span className="hidden lg:inline text-xs font-medium">
                  {customer ? customer.name.split(" ")[0] : "Account"}
                </span>
                <ChevronDown className="hidden lg:inline w-3 h-3 text-gray-400" />
              </button>

              {/* Account Dropdown */}
              {isAccountMenuOpen && (
                <div
                  onMouseLeave={() => setIsAccountMenuOpen(false)}
                  className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-xs animate-in fade-in duration-150"
                >
                  {customer ? (
                    <>
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="font-semibold text-gray-800">{customer.name}</p>
                        <p className="text-[11px] text-gray-500 truncate">{customer.email}</p>
                      </div>
                      <Link
                        href="/account"
                        onClick={() => setIsAccountMenuOpen(false)}
                        className="block px-4 py-2 hover:bg-gray-50 text-gray-700"
                      >
                        My Account Overview
                      </Link>
                      <Link
                        href="/account/orders"
                        onClick={() => setIsAccountMenuOpen(false)}
                        className="block px-4 py-2 hover:bg-gray-50 text-gray-700"
                      >
                        My Orders & Invoices
                      </Link>
                      <button
                        onClick={() => {
                          customerLogout();
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <div className="p-2 space-y-1">
                      <Link
                        href="/account/login"
                        onClick={() => setIsAccountMenuOpen(false)}
                        className="block text-center bg-[#143626] text-white py-2 rounded-xl font-semibold hover:bg-[#2D6A4F] transition"
                      >
                        Sign In / Register
                      </Link>
                    </div>
                  )}

                  {/* Admin link shortcut */}
                  <div className="border-t border-gray-100 mt-1 pt-1 bg-gray-50">
                    <Link
                      href={adminUser ? "/admin" : "/admin/login"}
                      onClick={() => setIsAccountMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-2 text-[11px] font-semibold text-[#2D6A4F] hover:text-[#143626]"
                    >
                      <span>Store Admin Dashboard</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C59B27]" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link
              href="/account/wishlist"
              className="relative p-2 rounded-full text-gray-700 hover:text-red-500 transition"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D0473E] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="flex items-center gap-2 bg-[#143626] hover:bg-[#2D6A4F] text-white px-4 py-2.5 rounded-full transition shadow-md group"
              aria-label="Open Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-[#F3C64F] group-hover:scale-110 transition" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-extrabold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold font-mono tracking-tight">
                {subtotal > 0 ? `₹${subtotal}` : "Cart"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. EXCEL MAIN MENU BAR WITH FULL-WIDTH MEGA MENU DROPDOWNS (Category -> Product -> Sub Product) */}
      <nav
        className="bg-[#0B2318] text-white border-t border-[#D4AF37]/25 shadow-inner relative"
        onMouseLeave={() => setActiveDropdownIndex(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center sm:justify-around gap-2 sm:gap-4 py-1.5 text-xs font-semibold whitespace-nowrap overflow-x-auto scrollbar-none">
            {USER_MENU_ITEMS.map((item, idx) => {
              const hasProducts = item.products.length > 0;
              const isHovered = activeDropdownIndex === idx;

              return (
                <div
                  key={item.slug}
                  onMouseEnter={() => setActiveDropdownIndex(idx)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setActiveDropdownIndex(null)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all duration-200 ${
                      isHovered
                        ? "bg-[#D4AF37] text-[#0B2318] font-bold shadow-md"
                        : "text-gray-100 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                    {hasProducts && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isHovered ? "rotate-180 text-[#0B2318]" : "text-gray-300"
                        }`}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full-Width Mega Menu Panel displaying Products & Sub Products */}
        {activeCategoryMenu && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white text-[#143626] shadow-2xl border-t border-b border-[#D4AF37]/30 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
              {/* Mega Menu Header */}
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{activeCategoryMenu.icon}</span>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#143626]">
                      {activeCategoryMenu.label}
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      Select any Product or Sub Product below
                    </p>
                  </div>
                </div>
                <Link
                  href={activeCategoryMenu.href}
                  onClick={() => setActiveDropdownIndex(null)}
                  className="inline-flex items-center gap-1.5 bg-[#143626] hover:bg-[#2D6A4F] text-[#F3C64F] px-4 py-2 rounded-full text-xs font-bold transition shadow-sm"
                >
                  <span>View All {activeCategoryMenu.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Products & Sub Products Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-5 max-h-[65vh] overflow-y-auto pr-1">
                {activeCategoryMenu.products.map((prod) => (
                  <div key={prod.slug} className="space-y-1.5">
                    <Link
                      href={`/category/${activeCategoryMenu.slug}?product=${prod.slug}`}
                      onClick={() => setActiveDropdownIndex(null)}
                      className="flex items-center justify-between text-xs font-bold text-[#143626] hover:text-[#C59B27] pb-1 border-b border-gray-100 transition group"
                    >
                      <span>{prod.name}</span>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition text-[#2D6A4F]" />
                    </Link>

                    {prod.subProducts.length > 0 ? (
                      <ul className="space-y-1 pt-0.5">
                        {prod.subProducts.map((sub) => (
                          <li key={sub.slug}>
                            <Link
                              href={`/category/${activeCategoryMenu.slug}?product=${prod.slug}&sub=${sub.slug}`}
                              onClick={() => setActiveDropdownIndex(null)}
                              className="block text-[11px] text-gray-600 hover:text-[#2D6A4F] hover:translate-x-0.5 transition py-0.5"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <Link
                        href={`/category/${activeCategoryMenu.slug}?product=${prod.slug}`}
                        onClick={() => setActiveDropdownIndex(null)}
                        className="inline-block text-[11px] text-[#2D6A4F] hover:underline pt-0.5"
                      >
                        Explore {prod.name} →
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <img
                  src="/images/logo.webp"
                  alt="The Natural Food"
                  className="h-9 w-auto object-contain"
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="mt-4">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search dry fruits, nuts, spices..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-full pl-9 pr-4 py-2 text-xs text-gray-800"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Excel Category -> Product -> Sub Product Mobile Accordion */}
              <div className="mt-6 space-y-1">
                {USER_MENU_ITEMS.map((item, idx) => {
                  const hasProducts = item.products.length > 0;
                  const isExpanded = mobileExpandedIndex === idx;

                  return (
                    <div key={item.slug} className="border-b border-gray-100/80 pb-1">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-gray-800 hover:text-[#143626]"
                        >
                          <span>{item.icon}</span>
                          <span>{item.label}</span>
                        </Link>
                        {hasProducts && (
                          <button
                            type="button"
                            onClick={() =>
                              setMobileExpandedIndex(isExpanded ? null : idx)
                            }
                            className="p-2 text-gray-400 hover:text-gray-600"
                          >
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {hasProducts && isExpanded && (
                        <div className="pl-6 pr-3 py-2 space-y-2.5 bg-gray-50/70 rounded-xl mb-1 max-h-72 overflow-y-auto">
                          {item.products.map((prod) => (
                            <div key={prod.slug} className="space-y-1">
                              <Link
                                href={`/category/${item.slug}?product=${prod.slug}`}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block text-xs font-bold text-[#143626] hover:text-[#C59B27]"
                              >
                                {prod.name}
                              </Link>
                              {prod.subProducts.length > 0 && (
                                <div className="pl-2.5 flex flex-wrap gap-1.5">
                                  {prod.subProducts.map((sub) => (
                                    <Link
                                      key={sub.slug}
                                      href={`/category/${item.slug}?product=${prod.slug}&sub=${sub.slug}`}
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className="text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded-full text-gray-600 hover:border-[#2D6A4F] hover:text-[#2D6A4F]"
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 text-xs text-gray-500 space-y-2">
              <p className="font-semibold text-[#143626]">The Natural Food, Coimbatore</p>
              <p>Direct Farm Harvest • 100% Raw & Natural</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
