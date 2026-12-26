"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Gift,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  Building,
  Truck,
  Sparkles,
  ShieldCheck,
  Award,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useNotification } from "@/context/NotificationContext";

export default function CorporateGiftingPage() {
  const { showToast } = useNotification();
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [boxQuantity, setBoxQuantity] = useState("50 - 200 Units");
  const [occasion, setOccasion] = useState("Diwali Festive Gifting");
  const [budgetPerBox, setBudgetPerBox] = useState("₹1,000 - ₹2,500");
  const [customNotes, setCustomNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast({
      type: "success",
      title: "Inquiry Received",
      message: "Our corporate gifting manager in Coimbatore will get in touch within 4 business hours.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-[#0B2318] via-[#143626] to-[#081C15] text-white py-16 sm:py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
            <span className="inline-flex items-center gap-1.5 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#E6BE58] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Gift className="w-4 h-4 text-[#E6BE58]" />
              <span>Bespoke Executive & Festive Gifting</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
              Elevate Your Corporate Relationships with Nature’s Finest
            </h1>
            <p className="text-sm sm:text-base text-gray-200/90 leading-relaxed font-light mb-8">
              Handcrafted seasoned pine caskets, custom laser-engraved corporate branding, airtight glass jars, and pan-India doorstep fulfillment across 500+ cities.
            </p>
          </div>
        </section>

        {/* Benefits & Form Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Offerings */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-widest block mb-1">
                  Why Leading Brands Choose TNF
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#143626] mb-4">
                  Sophisticated Packaging with Pure Botanical Goodness
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Unlike generic commercial sweets that expire quickly or generic dry fruits treated with chemical shine, The Natural Food guarantees 100% raw, unpolished, nitrogen-flushed nuts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mb-3">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#143626] mb-1">
                    Custom Logo Laser Engraving
                  </h4>
                  <p className="text-xs text-gray-500">
                    Etch your company insignia directly onto premium pine wood lids or gold-foil gift sleeves.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mb-3">
                    <Truck className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#143626] mb-1">
                    Direct Multi-Address Courier
                  </h4>
                  <p className="text-xs text-gray-500">
                    Provide an Excel sheet of employee/client addresses and we handle seamless doorstep delivery.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mb-3">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#143626] mb-1">
                    GST Input Tax Credit
                  </h4>
                  <p className="text-xs text-gray-500">
                    Receive verified GST B2B tax invoices for seamless business expense input credit.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-3xl border border-gray-100 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mb-3">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#143626] mb-1">
                    Volume Tier Pricing
                  </h4>
                  <p className="text-xs text-gray-500">
                    Discounts up to 25% for orders exceeding 100 units with free custom stationery.
                  </p>
                </div>
              </div>

              {/* Direct Store Contact */}
              <div className="p-6 bg-[#FAF8F5] rounded-3xl border border-gray-200/80 text-xs text-gray-700 space-y-2">
                <span className="font-bold text-[#143626] block">Direct Corporate Desk:</span>
                <p>The Natural Food, 5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore - 641002.</p>
                <div className="flex items-center gap-4 pt-1 font-mono">
                  <a href="tel:+919380048373" className="text-[#2D6A4F] font-bold hover:underline">
                    +91 93800 48373
                  </a>
                  <span>•</span>
                  <a href="mailto:support@thenaturalfood.in" className="text-[#2D6A4F] font-bold hover:underline">
                    support@thenaturalfood.in
                  </a>
                </div>
              </div>
            </div>

            {/* Right: RFP Form */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-lg">
              <h3 className="font-serif font-bold text-2xl text-[#143626] mb-2">
                Request Corporate Proposal & Samples
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Fill this brief form and our gifting specialist will provide a tailored digital catalog and quote.
              </p>

              {submitted ? (
                <div className="p-6 bg-[#D8F3DC]/60 border border-[#52B788]/40 rounded-2xl text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#2D6A4F] mx-auto" />
                  <h4 className="font-serif font-bold text-base text-[#143626]">Inquiry Dispatched!</h4>
                  <p className="text-xs text-gray-600">
                    Thank you, {contactPerson}. We have received your inquiry for {boxQuantity} for {companyName}. Our team in Coimbatore will connect with you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Company / Organization *</label>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Larsen & Toubro"
                        className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Contact Person Name *</label>
                      <input
                        type="text"
                        required
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        placeholder="e.g. Vignesh Kumar"
                        className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Business Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="vignesh@company.com"
                        className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 93800 48373"
                        className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Estimated Boxes</label>
                      <select
                        value={boxQuantity}
                        onChange={(e) => setBoxQuantity(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-2 py-2 text-xs focus:outline-none"
                      >
                        <option>25 - 50 Units</option>
                        <option>50 - 200 Units</option>
                        <option>200 - 500 Units</option>
                        <option>500+ Units (Enterprise)</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Occasion</label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-2 py-2 text-xs focus:outline-none"
                      >
                        <option>Diwali Festive</option>
                        <option>Annual Gala / Milestone</option>
                        <option>Client Appreciation</option>
                        <option>Wedding Celebration</option>
                        <option>New Year Gifting</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Budget / Box</label>
                      <select
                        value={budgetPerBox}
                        onChange={(e) => setBudgetPerBox(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-2 py-2 text-xs focus:outline-none"
                      >
                        <option>₹500 - ₹1,000</option>
                        <option>₹1,000 - ₹2,500</option>
                        <option>₹2,500 - ₹5,000</option>
                        <option>₹5,000+ Luxury Casket</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Custom Notes / Preferred Nuts</label>
                    <textarea
                      rows={3}
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder="e.g. Include personalized greeting cards and laser engraved logo on wooden boxes..."
                      className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#E6BE58]" />
                    <span>Submit Proposal Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
