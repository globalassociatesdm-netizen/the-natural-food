"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export interface NutSeedItem {
  id: string;
  name: string;
  slug: string;
  productSlug: string;
  categorySlug: string;
  bgColor: string;
  benefit: string;
  viewBox?: string;
  image: string;
}

export const NUT_SEED_ITEMS: NutSeedItem[] = [
  {
    id: "almond",
    name: "Almonds",
    slug: "almonds",
    productSlug: "almonds",
    categorySlug: "nuts",
    bgColor: "#7D5545",
    benefit: "Premium, Mamra, Salted, Pepper Flavoured & Fresh Almonds",
    viewBox: "70 306 55 84",
    image: "/images/products/almonds_supreme.jpg",
  },
  {
    id: "cashew",
    name: "Cashew",
    slug: "cashew",
    productSlug: "cashew",
    categorySlug: "nuts",
    bgColor: "#155E75",
    benefit: "Plain W240, W320, 2 Split, 4 Split, Peri Peri, Pepper & Salted",
    viewBox: "248 310 70 76",
    image: "/images/products/cashews_w240.jpg",
  },
  {
    id: "pista",
    name: "Pista",
    slug: "pista",
    productSlug: "pista",
    categorySlug: "nuts",
    bgColor: "#5D6E58",
    benefit: "Pistachio Green (Iranian) & Pista Roasted & Salted",
    viewBox: "426 310 72 78",
    image: "/images/products/pistachios_california.jpg",
  },
  {
    id: "raisins",
    name: "Raisins",
    slug: "raisins",
    productSlug: "raisins",
    categorySlug: "dry-fruits",
    bgColor: "#A77448",
    benefit: "Black Raisin (Seed & Seedless), Green Raisins, Abjosh & Munakka",
    viewBox: "616 310 58 78",
    image: "/images/products/raisins_green.jpg",
  },
  {
    id: "walnut",
    name: "Walnut",
    slug: "walnut",
    productSlug: "walnut",
    categorySlug: "nuts",
    bgColor: "#781D3E",
    benefit: "Walnut Kernels & Walnut Inshell",
    viewBox: "794 308 68 80",
    image: "/images/products/walnuts_chile.jpg",
  },
  {
    id: "pumpkin",
    name: "Pumpkin",
    slug: "pumpkin",
    productSlug: "pumpkin",
    categorySlug: "super-seeds",
    bgColor: "#225844",
    benefit: "Green & White Pumpkin Super Seeds",
    image: "/images/products/pumpkin_green.jpg",
  },
  {
    id: "chia",
    name: "Chia",
    slug: "chia",
    productSlug: "chia",
    categorySlug: "super-seeds",
    bgColor: "#2B3E52",
    benefit: "Triple-Cleaned Raw Chia Super Seeds",
    image: "/images/products/chia_seeds.jpg",
  },
  {
    id: "dates",
    name: "Dates",
    slug: "dates",
    productSlug: "dates",
    categorySlug: "dry-fruits",
    bgColor: "#6E331E",
    benefit: "Iranian Mazhafati, Ajwa, Safawi, Kimia, Medjool, Dry & Tunisian",
    image: "/images/products/dates_medjool.jpg",
  },
  {
    id: "figs",
    name: "Figs",
    slug: "figs",
    productSlug: "figs",
    categorySlug: "dry-fruits",
    bgColor: "#522340",
    benefit: "Sun-Dried Soft Figs (Anjeer)",
    image: "/images/products/figs_turkish.jpg",
  },
  {
    id: "cranberries",
    name: "Cranberries",
    slug: "cranberries",
    productSlug: "cranberries",
    categorySlug: "dry-fruits",
    bgColor: "#8E1E34",
    benefit: "Whole Ruby Dried Cranberries",
    image: "/images/products/cranberries_dried.jpg",
  },
  {
    id: "flax",
    name: "Flax",
    slug: "flax",
    productSlug: "flax",
    categorySlug: "super-seeds",
    bgColor: "#5D4037",
    benefit: "Plain & Roasted Golden Flax Super Seeds",
    image: "/images/products/flax_seeds.jpg",
  },
  {
    id: "apricot",
    name: "Apricot",
    slug: "apricot",
    productSlug: "apricot",
    categorySlug: "dry-fruits",
    bgColor: "#BD622B",
    benefit: "Plain & Dried Sun-Ripened Apricots",
    image: "/images/products/apricots_dried.jpg",
  },
  {
    id: "millets",
    name: "Millets",
    slug: "millets",
    productSlug: "millets",
    categorySlug: "kitchen-special",
    bgColor: "#6D5D3B",
    benefit: "Barnyard, Foxtail, Kodo, Little, Raagi, Red & White Jowar, Rye",
    image: "/images/products/flax_seeds.jpg",
  },
  {
    id: "energy-mix",
    name: "Energy Mix",
    slug: "energy-mix",
    productSlug: "energy-mix",
    categorySlug: "healthy-mix",
    bgColor: "#1B4332",
    benefit: "Nutrient-Rich Energy Mix, Berry Mix, Chai Masala & Badam Milk Mix",
    image: "/images/products/trail_mix.jpg",
  },
];

interface NutsSeedsCarouselProps {
  selectedSlug?: string;
  onSelect?: (slug: string) => void;
}

export default function NutsSeedsCarousel({
  selectedSlug,
  onSelect,
}: NutsSeedsCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeItem, setActiveItem] = useState<string>(selectedSlug || "almonds");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 380;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleCardClick = (item: NutSeedItem) => {
    setActiveItem(item.slug);
    if (onSelect) {
      onSelect(item.slug);
    }
  };

  return (
    <div className="w-full bg-[#FAF8F5] pt-6 pb-6">
      
      {/* 1. Breadcrumbs & Festive Announcement Sub-Header (Image 2 Reference) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200/80 pb-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
              <Link href="/" className="hover:text-[#143626] font-medium transition">
                Home
              </Link>
              <span>›</span>
              <Link href="/shop" className="hover:text-[#143626] font-medium transition">
                Shop
              </Link>
              <span>›</span>
              <span className="text-[#C59B27] font-semibold">Nuts & Superfood Seeds</span>
            </div>
            
            <p className="text-xs sm:text-sm text-gray-800 font-medium">
              <span className="font-bold text-[#143626]">Fresh 2026 Harvest Is Here!</span>{" "}
              <span className="text-[#C59B27]">✨</span>{" "}
              100% raw, unpolished Nuts, Dry Fruits &amp; Super Seeds — packed fresh in Coimbatore.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#143626] text-[#E6BE58] px-3 py-1 rounded-full text-xs font-semibold shadow-xs">
              <Sparkles className="w-3 h-3 text-[#E6BE58]" />
              Triple-Sorted Harvest
            </span>
          </div>
        </div>
      </div>

      {/* 2. FULL-LENGTH Full-Width Scrolling Belt Track */}
      <div className="relative w-full overflow-hidden group">
        
        {/* Left Arrow Button */}
        <button
          onClick={() => handleScroll("left")}
          aria-label="Previous nuts"
          className={`absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white shadow-2xl border border-gray-200 flex items-center justify-center text-gray-700 hover:text-[#143626] hover:scale-110 active:scale-95 transition-all duration-200 ${
            canScrollLeft ? "opacity-100" : "opacity-40 pointer-events-none"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={() => handleScroll("right")}
          aria-label="Next nuts"
          className={`absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white shadow-2xl border border-gray-200 flex items-center justify-center text-gray-700 hover:text-[#143626] hover:scale-110 active:scale-95 transition-all duration-200 ${
            canScrollRight ? "opacity-100" : "opacity-40 pointer-events-none"
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Left/Right Smooth Edge Vignette Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#FAF8F5] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#FAF8F5] to-transparent z-20 pointer-events-none" />

        {/* Horizontal Uniform Pill Container */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex items-center gap-5 sm:gap-6 overflow-x-auto scrollbar-none py-5 px-6 sm:px-12 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {NUT_SEED_ITEMS.map((item) => {
            const isSelected = activeItem === item.slug;

            return (
              <div
                key={item.id}
                onClick={() => handleCardClick(item)}
                className="flex-shrink-0 cursor-pointer select-none"
              >
                <div
                  className={`group relative flex items-center transition-transform duration-300 ${
                    isSelected ? "scale-105" : "hover:-translate-y-1 hover:scale-102"
                  }`}
                >
                  {/* Uniform Standardized Capsule Pill (Identical width, height, margin) */}
                  <div
                    style={{ backgroundColor: item.bgColor }}
                    className={`relative flex items-center h-[58px] sm:h-[62px] min-w-[195px] max-w-[195px] sm:min-w-[210px] sm:max-w-[210px] pl-16 pr-5 rounded-full shadow-md transition-all duration-300 border ${
                      isSelected
                        ? "ring-4 ring-[#D4AF37] ring-offset-2 ring-offset-[#FAF8F5] shadow-2xl border-white"
                        : "border-white/15 hover:shadow-xl"
                    }`}
                  >
                    {/* Uniform Left Overlapping Popping-Out Nut Cutout */}
                    <div className="absolute -left-3.5 sm:-left-4 top-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center z-20 pointer-events-none transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-3 drop-shadow-[0_8px_14px_rgba(0,0,0,0.38)]">
                      {item.viewBox ? (
                        /* Cutout from Reference Screenshot */
                        <div className="relative w-full h-full flex items-center justify-center">
                          <svg
                            viewBox={item.viewBox}
                            className="w-full h-full object-contain filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.25)]"
                            style={{ maxHeight: "100%", maxWidth: "100%" }}
                          >
                            <image
                              href="/images/banners/user_reference_sample.jpg"
                              width="1024"
                              height="390"
                            />
                          </svg>
                        </div>
                      ) : (
                        /* Clean High-Resolution Circular Product Cutout */
                        <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-white/95 shadow-xl bg-white ring-2 ring-black/15">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      )}
                    </div>

                    {/* Uniform Centered Pill Label */}
                    <div className="flex flex-col justify-center overflow-hidden">
                      <span className="text-white font-medium text-sm sm:text-base tracking-wide leading-tight truncate">
                        {item.name}
                      </span>
                      {isSelected && (
                        <span className="text-[#F3C64F] text-[10px] font-bold tracking-wider uppercase">
                          Selected ✓
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Selected Category Benefit & Quick Link */}
      {activeItem && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
          <div className="flex items-center justify-between bg-white px-5 py-2.5 rounded-2xl border border-gray-200/80 shadow-xs text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#143626] capitalize">
                {NUT_SEED_ITEMS.find((n) => n.slug === activeItem)?.name}:
              </span>
              <span className="text-gray-600">
                {NUT_SEED_ITEMS.find((n) => n.slug === activeItem)?.benefit}
              </span>
            </div>

            <Link
              href={`/category/${NUT_SEED_ITEMS.find((n) => n.slug === activeItem)?.categorySlug || "nuts"}?product=${NUT_SEED_ITEMS.find((n) => n.slug === activeItem)?.productSlug || "almonds"}`}
              className="font-bold text-[#2D6A4F] hover:text-[#143626] hover:underline flex items-center gap-1 transition"
            >
              <span>Explore Collection</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
