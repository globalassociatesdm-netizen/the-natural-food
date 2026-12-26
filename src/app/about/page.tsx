"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ShieldCheck, Heart, Leaf, MapPin, Award, CheckCircle2 } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-r from-[#0B2318] to-[#1B4332] text-white py-16 sm:py-24 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E6BE58] block mb-3">
              Our Coimbatore Roots
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold mb-6 leading-tight">
              Pure Botanical Nutrition, <br />
              Delivered with Uncompromising Integrity.
            </h1>
            <p className="text-sm sm:text-base text-gray-200/90 max-w-2xl mx-auto leading-relaxed font-light">
              Founded on Robertson Road in R.S. Puram, Coimbatore, The Natural Food exists to bridge the gap between conscientious farm harvests and wholesome everyday living.
            </p>
          </div>
        </section>

        {/* Narrative & Commitment */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
                The Story Behind Every Shell
              </h2>
              <p>
                In an era dominated by industrialized grocery warehousing, dry fruits frequently sit in distribution channels for months, exposed to humidity, chemical sulfur bleaching to artificially brighten color, and mineral oil glazes to simulate fresh shine.
              </p>
              <p>
                <strong>The Natural Food</strong> took the opposite path. We established direct relationships with certified ethical growers in California (Almonds), Chile (Walnuts), Mangalore (Jumbo Cashews), and Turkey (Sun-ripened Figs). Every raw shipment arrives directly to our Coimbatore packaging hub where it is nitrogen-sealed in hermetic freshness barriers.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl aspect-square bg-[#F4EFEA] border border-gray-200">
              <img
                src="/images/banners/hero_dry_fruits_banner.jpg"
                alt="Coimbatore sorting and freshness"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Three Core Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs">
              <Leaf className="w-8 h-8 text-[#2D6A4F] mb-4" />
              <h3 className="font-serif font-bold text-base text-[#143626] mb-2">
                100% Raw & Unbleached
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Zero artificial colors, preservatives, or chemical washes. You taste the authentic, creamy sweetness of true nature.
              </p>
            </div>

            <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs">
              <ShieldCheck className="w-8 h-8 text-[#2D6A4F] mb-4" />
              <h3 className="font-serif font-bold text-base text-[#143626] mb-2">
                Triple-Stage Sorting
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Every batch is manually graded to remove broken halves, shell fragments, and dry kernels so every bite is uniformly crisp.
              </p>
            </div>

            <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs">
              <Award className="w-8 h-8 text-[#2D6A4F] mb-4" />
              <h3 className="font-serif font-bold text-base text-[#143626] mb-2">
                Coimbatore Heritage
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Proudly serving local families and national patrons with transparent pricing, ethical sourcing, and genuine care.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
