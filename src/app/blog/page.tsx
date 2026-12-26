"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Calendar, Clock, ArrowRight, User } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function BlogPage() {
  const articles = [
    {
      id: "art-1",
      title: "Why Overnight Soaking Unlocks 40% More Nutrients in Almonds",
      category: "Morning Nutrition",
      date: "October 12, 2026",
      readTime: "4 min read",
      image: "/images/products/almonds_supreme.jpg",
      excerpt: "Raw almonds are naturally protected by enzyme inhibitors like tannin. Discover how soaking in clean room-temperature water unlocks bioavailable Vitamin E and improves cognitive absorption.",
    },
    {
      id: "art-2",
      title: "Ancient Indian Cooling Elixirs: Chia Seeds & Organic Damask Rose Gulkand",
      category: "Ayurvedic Wellness",
      date: "September 28, 2026",
      readTime: "5 min read",
      image: "/images/products/chia_seeds.jpg",
      excerpt: "Suffering from excess acidity or fatigue? Combine raw chia seed gel with clay-pot cured rose petal gulkand for an all-natural internal coolant trusted across Tamil Nadu households.",
    },
    {
      id: "art-3",
      title: "Sun-Dried Turkish Anjeer: The Ultimate Natural Iron & Bone Mineral Booster",
      category: "Superfood Science",
      date: "September 15, 2026",
      readTime: "3 min read",
      image: "/images/products/figs_turkish.jpg",
      excerpt: "Sun-drying concentrates calcium, potassium, and soluble fiber threefold compared to fresh figs. Here is how daily anjeer consumption promotes healthy hemoglobin and cardiovascular elasticity.",
    },
    {
      id: "art-4",
      title: "Healthy Snack Swaps: Why Roasted Himalayan Salt Fox Nuts Beat Potato Chips",
      category: "Guilt-Free Snacking",
      date: "August 20, 2026",
      readTime: "4 min read",
      image: "/images/products/trail_mix.jpg",
      excerpt: "Puffed lotus seeds (makhana) have near-zero glycemic index and high magnesium. Read our guide to making slow-roasted crunchy evening snacks with cold-pressed olive oil.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2D6A4F] block mb-2">
            The Natural Food Journal
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#143626] mb-3">
            Botanical Recipes & Health Wisdom
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Insights on dry fruit digestion, ancient Indian cooling recipes, and healthy mindful snacking from our Coimbatore team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-lg transition group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-[#0B2318] text-[#E6BE58] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {art.category}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-4 text-[11px] text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{art.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{art.readTime}</span>
                    </span>
                  </div>

                  <h2 className="font-serif font-bold text-lg sm:text-xl text-[#143626] mb-3 group-hover:text-[#2D6A4F] transition leading-snug">
                    {art.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 pt-2 border-t border-gray-50 flex justify-between items-center text-xs">
                <span className="font-semibold text-[#2D6A4F] group-hover:text-[#143626] flex items-center gap-1">
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[10px] text-gray-400">The Natural Food editorial</span>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
