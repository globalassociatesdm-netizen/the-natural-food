"use client";

import React from "react";
import Link from "next/link";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <span className="font-semibold text-[#143626]">Privacy Policy</span>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-sm space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <div className="border-b border-gray-100 pb-4">
            <h1 className="font-serif text-3xl font-bold text-[#143626]">
              Privacy & Data Protection Policy
            </h1>
            <p className="text-xs text-gray-400 mt-1">Effective Date: October 2026</p>
          </div>

          <p>
            At <strong>The Natural Food</strong> (thenaturalfood.in), we respect the privacy of our customers and visitors. This Privacy Policy details how we collect, handle, and protect your personal details when you browse our storefront or purchase our dry fruits.
          </p>

          <h3 className="font-serif font-bold text-base text-[#143626]">1. Information We Collect</h3>
          <p>
            When placing an order or registering for an account, we collect:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-600">
            <li>Contact details: Name, email address, mobile phone number.</li>
            <li>Fulfillment details: Delivery address, billing address, PIN code.</li>
            <li>Transaction references: Razorpay payment ID and invoice records. (We do not store your credit/debit card numbers or CVV).</li>
          </ul>

          <h3 className="font-serif font-bold text-base text-[#143626]">2. Purpose of Data Use</h3>
          <p>
            Your information is used strictly to fulfill your orders, generate statutory Indian GST invoices, transmit SMS/email delivery tracking updates, and communicate important service notifications. We do not sell or rent customer data to third-party marketing brokers.
          </p>

          <h3 className="font-serif font-bold text-base text-[#143626]">3. Security Standards</h3>
          <p>
            All communications are encrypted using modern 256-bit TLS/SSL certificates. Online payment transactions are processed through PCI-DSS Level 1 compliant gateway partners (Razorpay).
          </p>

          <h3 className="font-serif font-bold text-base text-[#143626]">4. Contact Our Grievance Officer</h3>
          <p>
            For questions or requests to update or delete your profile records, write to:
            <br />
            <strong>Privacy Officer, The Natural Food, 5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002, India</strong>. Email: <strong>support@thenaturalfood.in</strong>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
