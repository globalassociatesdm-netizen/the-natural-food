"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, Phone, Mail } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqData = [
    {
      q: "Where is The Natural Food based and where do you ship from?",
      a: "The Natural Food is headquartered and operated from 5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002. All our raw almonds, cashews, walnuts, seeds, and gift hampers are stored in climate-controlled facilities and dispatched directly from our Coimbatore hub to ensure optimal freshness across India.",
    },
    {
      q: "Are your dry fruits polished, sulfur-bleached, or sweetened?",
      a: "Never. We enforce a strict chemical-free policy. Our almonds and cashews are 100% raw and unpolished, our Turkish figs and apricots are sun-ripened without sulfur dioxide treatments, and our seeds are 100% natural without artificial additives.",
    },
    {
      q: "How does your packaging ensure freshness and long shelf-life?",
      a: "We utilize multi-layer barrier pouches and airtight glass jars with nitrogen flushing. Nitrogen replaces oxygen inside the package, preventing oxidation of delicate healthy Omega fatty acids and locking in the natural crunch and aroma for up to 9 months.",
    },
    {
      q: "How are delivery charges calculated?",
      a: "Delivery charges apply to all orders based on the total package weight: ₹100 for orders up to 1 kg, plus an additional ₹50 for every extra 500 grams above 1 kg. The exact weight and delivery charge are calculated automatically in your cart and checkout.",
    },
    {
      q: "Can I customize gift hampers for weddings or corporate events?",
      a: "Yes! We specialize in bespoke seasoned pine wood caskets, brass-accented festive hampers, and laser-engraved corporate branding with custom greetings. Visit our Corporate Gifting page or call 93800 48373 for customized proposals and bulk tier discounts.",
    },
    {
      q: "How can I track my shipment once dispatched?",
      a: "As soon as your package is dispatched, we send an automated SMS and email containing your carrier name (Delhivery / BlueDart) and AWB tracking code. You can also visit our Track Order page at any time to inspect live delivery status.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept all major Indian payment methods through our secure Razorpay gateway: Instant UPI (Google Pay, PhonePe, Paytm, BHIM), RuPay, Visa, Mastercard, NetBanking across all Indian banks, as well as Cash on Delivery (COD).",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2D6A4F] block mb-2">
            Got Questions?
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626] mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Everything you need to know about our sourcing, packaging, delivery timelines, and bulk orders.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm divide-y divide-gray-100 mb-12">
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4 first:pt-0 last:pb-0">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center text-left gap-4 py-2 text-sm font-bold text-[#143626] hover:text-[#2D6A4F] transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-[#2D6A4F]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-2 pr-6">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="bg-[#FAF8F5] rounded-3xl border border-gray-200/80 p-8 text-center max-w-xl mx-auto">
          <HelpCircle className="w-8 h-8 text-[#2D6A4F] mx-auto mb-2" />
          <h3 className="font-serif font-bold text-lg text-[#143626] mb-1">
            Still Have Questions?
          </h3>
          <p className="text-xs text-gray-600 mb-6">
            We are always happy to assist with orders, allergen inquiries, or corporate requirements.
          </p>
          <div className="flex justify-center gap-4 text-xs font-semibold">
            <a
              href="tel:+919380048373"
              className="bg-[#143626] text-white px-5 py-2.5 rounded-full hover:bg-[#2D6A4F] transition shadow-xs"
            >
              Call +91 93800 48373
            </a>
            <Link
              href="/contact"
              className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-full hover:bg-gray-50 transition"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
