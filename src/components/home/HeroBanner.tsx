"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Leaf,
  Star,
} from "lucide-react";

interface BannerSlide {
  id: string;
  tabLabel: string;
  isSpecialFestive?: boolean;
  bgGradient: string;
  accentColor: string;
  badge: {
    icon: typeof Sparkles;
    text: string;
  };
  title: string;
  highlightText: string;
  subtitle: string;
  highlightTag: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
  image: string;
  imageAlt: string;
}

const bannerSlides: BannerSlide[] = [
  {
    id: "festive-harvest",
    tabLabel: "✨ Festive Collection",
    bgGradient: "from-[#3D0610]/95 via-[#5E0A18]/80 to-[#29030A]/75",
    accentColor: "#F3C64F",
    badge: {
      icon: Sparkles,
      text: "The Natural Food • Harvest 2026 Collection",
    },
    title: "FESTIVE SEASON",
    highlightText: "GOURMET DRY FRUITS & NUTS",
    subtitle:
      "Hand-graded Almonds, W240 Cashews, Walnut Kernels, Medjool Dates, Dried Figs & Cranberries. Freshly packed in Coimbatore.",
    highlightTag: "100% RAW & UNPOLISHED",
    primaryCta: {
      text: "Shop Collection",
      href: "/shop",
    },
    secondaryCta: {
      text: "Explore Dry Fruits",
      href: "/category/dry-fruits",
    },
    image: "/images/banners/hero_festive_tnf.jpg",
    imageAlt: "The Natural Food Festive Season Dry Fruits & Nuts Collection",
  },
  {
    id: "supreme-nuts",
    tabLabel: "🌰 Nuts Collection",
    isSpecialFestive: false,
    bgGradient: "from-[#071F15]/95 via-[#0E3B28]/85 to-[#04120C]/90",
    accentColor: "#E6BE58",
    badge: {
      icon: Star,
      text: "Almonds, Cashew, Pista, Walnut, Peanuts & Hazelnut",
    },
    title: "ROYAL HARVEST",
    highlightText: "PREMIUM NUTS COLLECTION",
    subtitle:
      "Mamra & Premium Almonds, Plain W240 & Peri Peri Cashews, Iranian Green Pista, Walnut Kernels & Inshell.",
    highlightTag: "TRIPLE-SORTED GRADE",
    primaryCta: {
      text: "Shop Nuts",
      href: "/category/nuts",
    },
    secondaryCta: {
      text: "Explore Cashew",
      href: "/category/nuts?product=cashew",
    },
    image: "/images/banners/hero_dry_fruits_banner.jpg",
    imageAlt: "Gourmet Dry Fruits and Whole Nuts Platter",
  },
  {
    id: "superfoods-seeds",
    tabLabel: "🌱 Super Seeds & Healthy Mix",
    isSpecialFestive: false,
    bgGradient: "from-[#0F1E2E]/95 via-[#1B3654]/85 to-[#0A141F]/90",
    accentColor: "#52B788",
    badge: {
      icon: Leaf,
      text: "Super Seeds & Healthy Mix • Clean Daily Energy",
    },
    title: "DAILY VITALITY",
    highlightText: "SUPER SEEDS & HEALTHY MIX",
    subtitle:
      "Flax, Green & White Pumpkin, Basil, Chia, Cucumber, Sunflower & Watermelon seeds plus Energy & Berry Mixes.",
    highlightTag: "HERMETICALLY SEALED",
    primaryCta: {
      text: "Shop Super Seeds",
      href: "/category/super-seeds",
    },
    secondaryCta: {
      text: "Explore Healthy Mix",
      href: "/category/healthy-mix",
    },
    image: "/images/banners/hero_superfoods_luxury.jpg",
    imageAlt: "Super Seeds and Healthy Mixes",
  },
  {
    id: "kitchen-special",
    tabLabel: "🌿 Kitchen Special",
    isSpecialFestive: false,
    bgGradient: "from-[#2B0E1B]/95 via-[#4A1830]/85 to-[#1E0913]/90",
    accentColor: "#F3C64F",
    badge: {
      icon: Gift,
      text: "Millets, Heirloom Rice, Bamboo Salt, Honey & Whole Spices",
    },
    title: "PANTRY ESSENTIALS",
    highlightText: "KITCHEN SPECIAL & SPICES",
    subtitle:
      "Traditional Millets, Black/Red/Bamboo Rice, Bamboo Salt, Raw Honey, and 18 aromatic Whole Spices.",
    highlightTag: "FRESH HARVEST 2026",
    primaryCta: {
      text: "Shop Kitchen Special",
      href: "/category/kitchen-special",
    },
    secondaryCta: {
      text: "Corporate Orders",
      href: "/corporate-gifting",
    },
    image: "/images/banners/hero_hampers_wide.jpg",
    imageAlt: "Kitchen Special Millets, Rice and Whole Spices",
  },
];

const AUTOPLAY_INTERVAL = 6000;

export default function HeroBanner() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % bannerSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  }, []);

  // Autoplay
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative w-full bg-[#FAF8F5] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 100% Full-Width Edge-to-Edge Banner Container (Stretched completely to left and right edges) */}
      <div className="relative w-full overflow-hidden h-[240px] sm:h-[290px] md:h-[330px] lg:h-[360px] border-b border-[#D4AF37]/25 flex flex-col justify-between shadow-md">
        
        {bannerSlides.map((slide, idx) => {
          const isActive = idx === currentSlideIndex;
          const SlideBadgeIcon = slide.badge.icon;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 -z-10 pointer-events-none"
              }`}
            >
              {/* Background Image - Absolute Inset-0 to avoid pushing content */}
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Rich Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-90 lg:opacity-85`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

              {/* Content Layout - Centered cleanly within container */}
              <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-between py-5 sm:py-6 text-white">
                
                {/* Top Badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase border border-white/15">
                    <SlideBadgeIcon className="w-3 h-3" style={{ color: slide.accentColor }} />
                    <span className="text-gray-200">{slide.badge.text}</span>
                  </span>
                </div>

                {/* Center Headlines */}
                <div className="max-w-xl my-auto">
                  <span
                    className="text-xs sm:text-sm uppercase tracking-widest font-bold block mb-1"
                    style={{ color: slide.accentColor }}
                  >
                    {slide.title}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
                    {slide.highlightText}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-200 mt-2 line-clamp-2 max-w-lg font-light leading-relaxed">
                    {slide.subtitle}
                  </p>
                </div>

                {/* Bottom Actions & Coupon */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-3">
                    <Link
                      href={slide.primaryCta.href}
                      className="bg-[#D4AF37] hover:bg-[#E6BE58] text-[#0B2318] px-5 sm:px-6 py-2 sm:py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition shadow-lg hover:shadow-xl hover:scale-103 flex items-center gap-1.5"
                    >
                      <span>{slide.primaryCta.text}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {slide.secondaryCta && (
                      <Link
                        href={slide.secondaryCta.href}
                        className="hidden sm:inline-flex border border-white/30 hover:bg-white/15 text-white px-4 py-2 rounded-full font-medium text-xs transition"
                      >
                        {slide.secondaryCta.text}
                      </Link>
                    )}
                  </div>

                  {/* Quality Tag */}
                  <div className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-xl border border-white/20 text-white text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#F3C64F]" />
                    <span className="text-[#F3C64F] font-semibold tracking-wider uppercase">
                      {slide.highlightTag}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          );
        })}

        {/* Left Arrow Button (Spanned to far left) */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 shadow-xl"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Right Arrow Button (Spanned to far right) */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 shadow-xl"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Bottom Dot Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
          {bannerSlides.map((slide, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <button
                key={slide.id}
                onClick={() => setCurrentSlideIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#F3C64F] shadow-sm"
                    : "w-2 bg-white/40 hover:bg-white/80"
                }`}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}
