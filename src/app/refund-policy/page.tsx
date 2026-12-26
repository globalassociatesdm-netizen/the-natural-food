"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <span className="font-semibold text-[#143626]">Cancellation & Refund Policy</span>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-sm space-y-8 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <div className="border-b border-gray-100 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2D6A4F] block mb-1">
              Customer First
            </span>
            <h1 className="font-serif text-3xl font-bold text-[#143626]">
              Cancellation & Refund Policy
            </h1>
            <p className="text-xs text-gray-400 mt-1 font-mono">Last updated: October 2026</p>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              1. Our Freshness Pledge
            </h2>
            <p>
              At <strong>The Natural Food</strong>, we take extreme pride in the botanical purity, moisture balance, and freshness of our dry fruits, nuts, and seeds. Because these are edible consumables, our return guidelines are established to maintain food safety and hygienic standards while safeguarding our patrons.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              2. Order Cancellation
            </h2>
            <p>
              You may cancel an order free of charge at any time before it has been dispatched from our Coimbatore fulfillment center. To cancel, please reach out to our support desk immediately at <strong>+91 93800 48373</strong> or email <strong>support@thenaturalfood.in</strong> with your order reference.
            </p>
            <p>
              Once an order has been handed over to the shipping carrier and an AWB has been generated, cancellations cannot be processed; however, our replacement warranty applies upon delivery.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              3. 7-Day Replacement Guarantee for Damaged or Incorrect Items
            </h2>
            <p>
              We gladly provide an immediate free replacement or refund in any of the following circumstances:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Package arrived with physical damage or broken exterior seal.</li>
              <li>Incorrect product or variant weight delivered.</li>
              <li>Quality defects or unexpected taste issues reported within 7 days of package delivery.</li>
            </ul>
            <p>
              To initiate a replacement, please capture 2 clear photos of the package and email them to <strong>support@thenaturalfood.in</strong> or WhatsApp <strong>93800 48373</strong>. We will arrange a replacement dispatched via priority air without requiring cumbersome reverse pickups.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              4. Refund Processing Timeframe
            </h2>
            <p>
              Approved refunds are credited back to the original payment source (UPI account, Credit/Debit card, or NetBanking) via Razorpay within <strong>3 to 5 business days</strong>. For Cash on Delivery orders, refunds are credited directly to your verified UPI ID or bank account.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
