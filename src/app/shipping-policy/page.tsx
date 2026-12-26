"use client";

import React from "react";
import Link from "next/link";
import { Truck, ShieldCheck, Clock, MapPin, CheckCircle2 } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <span className="font-semibold text-[#143626]">Shipping & Delivery Policy</span>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-sm space-y-8 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <div className="border-b border-gray-100 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2D6A4F] block mb-1">
              Transparent Logistics
            </span>
            <h1 className="font-serif text-3xl font-bold text-[#143626]">
              Shipping & Delivery Policy
            </h1>
            <p className="text-xs text-gray-400 mt-1 font-mono">Last updated: October 2026</p>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              1. Fulfillment Hub & Dispatch Timeframe
            </h2>
            <p>
              All orders are hand-sorted, moisture-verified, and dispatched directly from our registered packaging facility located at:
              <br />
              <strong>The Natural Food, 5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002, India.</strong>
            </p>
            <p>
              Orders confirmed before 2:00 PM IST on business days (Monday to Saturday) are dispatched on the same day. Orders placed after 2:00 PM or on Sundays/public holidays are dispatched on the following business day.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              2. Delivery Charges (Applicable to All Orders)
            </h2>
            <p className="text-gray-600">
              Delivery is not free. Delivery charges are calculated automatically based on the total package weight and added to your order amount:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
              <li>
                <strong>Up to 1 kg:</strong> Flat delivery charge of <strong>₹100</strong>.
              </li>
              <li>
                <strong>Above 1 kg:</strong> An additional <strong>₹50</strong> is charged for every extra <strong>500 grams</strong> (or part thereof).
              </li>
              <li>
                <strong>Express Air Priority (Optional):</strong> An optional priority upgrade surcharge of <strong>₹80</strong> applies for expedited air shipping via BlueDart or Delhivery Air.
              </li>
              <li>
                <strong>Cash on Delivery (COD):</strong> Where enabled, an additional handling verification charge of <strong>₹40</strong> is levied by the carrier.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              3. Estimated Delivery Timelines
            </h2>
            <div className="rounded-2xl border border-gray-200 overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#FAF8F5] text-gray-700 uppercase font-bold text-[10px]">
                  <tr>
                    <th className="p-3">Destination Region</th>
                    <th className="p-3">Standard Courier</th>
                    <th className="p-3">Express Air</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600">
                  <tr>
                    <td className="p-3 font-semibold text-gray-900">Coimbatore Metro & Suburbs</td>
                    <td className="p-3">Same Day / 24 Hours</td>
                    <td className="p-3">Same Day Priority</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-900">Tamil Nadu, Kerala & Bengaluru</td>
                    <td className="p-3">24 – 48 Hours</td>
                    <td className="p-3">Next Day Delivery</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-900">Rest of India (Metro Cities)</td>
                    <td className="p-3">2 – 3 Business Days</td>
                    <td className="p-3">1 – 2 Business Days</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-900">Remote & North-East Locations</td>
                    <td className="p-3">4 – 6 Business Days</td>
                    <td className="p-3">3 – 4 Business Days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              4. Real-Time Tracking & AWB Updates
            </h2>
            <p>
              Once your shipment is handed to our integrated logistics partner (Shiprocket / Delhivery / BlueDart), an automated SMS and email notification is dispatched containing your unique Air Waybill (AWB) number and live tracking link. You can also monitor real-time milestones anytime via our{" "}
              <Link href="/track-order" className="text-[#2D6A4F] font-bold underline">
                Track Order Portal
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif font-bold text-base text-[#143626]">
              5. Contact for Delivery Inquiries
            </h2>
            <p>
              For any dispatch delays or urgent requests, please contact our logistics team directly:
              <br />
              Phone: <strong>+91 93800 48373</strong> | Email: <strong>support@thenaturalfood.in</strong>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
