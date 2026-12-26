"use client";

import React from "react";
import Link from "next/link";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <span className="font-semibold text-[#143626]">Terms & Conditions</span>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-sm space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <div className="border-b border-gray-100 pb-4">
            <h1 className="font-serif text-3xl font-bold text-[#143626]">
              Terms and Conditions
            </h1>
            <p className="text-xs text-gray-400 mt-1">Effective Date: October 2026</p>
          </div>

          <p>
            Welcome to <strong>The Natural Food</strong> (thenaturalfood.in). By accessing our website, browsing our product catalogue, or placing an order, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <h3 className="font-serif font-bold text-base text-[#143626]">1. Business Identity</h3>
          <p>
            This website is owned and operated by <strong>The Natural Food</strong>, having its principal place of business at <strong>5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002, India</strong>. Contact Phone: +91 93800 48373. Email: support@thenaturalfood.in.
          </p>

          <h3 className="font-serif font-bold text-base text-[#143626]">2. Pricing & Indian Taxes</h3>
          <p>
            All prices listed on our website are in Indian Rupees (INR ₹) and are inclusive of applicable Goods and Services Tax (GST 5% on dry fruits). We reserve the right to revise prices, discounts, and pack sizes in accordance with seasonal agricultural market fluctuations without prior notification.
          </p>

          <h3 className="font-serif font-bold text-base text-[#143626]">3. Electronic Invoicing</h3>
          <p>
            For every verified purchase, an automated GST-compliant Tax Invoice is generated and made available for instant download in your account and dispatched to your registered email address.
          </p>

          <h3 className="font-serif font-bold text-base text-[#143626]">4. Governing Jurisdiction</h3>
          <p>
            Any dispute arising out of or related to the use of this website or orders fulfilled by The Natural Food shall be subject exclusively to the jurisdiction of the competent courts in <strong>Coimbatore, Tamil Nadu, India</strong>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
