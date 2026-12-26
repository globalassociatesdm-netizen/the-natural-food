"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Phone, MapPin, Truck, X } from "lucide-react";

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const tickerItems = [
    "🌰 The Natural Food • Hand-Sorted Harvest 2026 🌰",
    "Pure • Fresh • Unpolished",
    "🚚 Pan-India Delivery • ₹100 up to 1 kg (+₹50 per extra 500g)",
    "🌰 100% Raw California Almonds & Jumbo W240 Cashews",
    "🌿 Zero Preservatives & Chemical-Free Clean Harvest",
    "🎁 Custom Corporate & Festive Gift Hampers Available",
  ];

  return (
    <div className="bg-[#0B2318] text-[#F3C64F] text-xs py-2 border-b border-[#D4AF37]/25 relative z-50 overflow-hidden select-none">
      {/* Top Info Strip */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4 text-[11px] mb-1 pb-1 border-b border-white/10 hidden md:flex">
        <div className="flex items-center gap-3 text-white/80">
          <span className="flex items-center gap-1 text-[#F3C64F] font-bold">
            <Sparkles className="w-3 h-3 text-[#F3C64F]" />
            Pure & Fresh Harvest 2026
          </span>
          <span>•</span>
          <span>Coimbatore Doorstep Delivery</span>
        </div>

        <div className="flex items-center gap-4 text-white/80">
          <a
            href="tel:+919380048373"
            className="flex items-center gap-1 hover:text-[#F3C64F] transition"
          >
            <Phone className="w-3 h-3 text-[#52B788]" />
            <span>+91 93800 48373</span>
          </a>
          <span>•</span>
          <Link
            href="/track-order"
            className="flex items-center gap-1 hover:text-[#F3C64F] transition"
          >
            <Truck className="w-3 h-3 text-[#F3C64F]" />
            <span>Track Order</span>
          </Link>
          <span>•</span>
          <span className="flex items-center gap-1 text-white/70">
            <MapPin className="w-3 h-3 text-[#52B788]" />
            <span>R.S. Puram, Coimbatore</span>
          </span>
          <button
            onClick={() => setIsVisible(false)}
            className="text-white/60 hover:text-white transition ml-2"
            aria-label="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Infinite Continuous Scrolling Offer Marquee (Botanical Green & Gold) */}
      <div className="relative w-full overflow-hidden flex items-center">
        <div className="animate-marquee flex items-center gap-6 whitespace-nowrap text-xs font-semibold tracking-wide">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((text, idx) => (
            <React.Fragment key={idx}>
              <span className="text-white hover:text-[#F3C64F] transition-colors cursor-pointer">
                {text}
              </span>
              <span className="text-[#D4AF37]/60 font-bold">||</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
