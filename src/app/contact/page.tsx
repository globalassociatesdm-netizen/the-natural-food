"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useNotification } from "@/context/NotificationContext";

export default function ContactPage() {
  const { showToast } = useNotification();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Order Assistance");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast({
      type: "success",
      title: "Message Sent",
      message: "Thank you for writing to us. Our Coimbatore team will respond within 24 hours.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2D6A4F] block mb-2">
            Get in Touch
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#143626] mb-3">
            We’d Love to Hear From You
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Have a question about product weights, custom corporate hampers, or bulk orders? Visit our store in R.S. Puram or drop a note below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Contact Info Cards */}
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3 text-xs">
              <div className="w-10 h-10 rounded-2xl bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mb-2">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-[#143626]">
                Our Registered Store & Hub
              </h3>
              <p className="text-gray-600 leading-relaxed">
                5, Robertson Rd, Near Milk Company, <br />
                R.S. Puram, Coimbatore, <br />
                Tamil Nadu 641002, India.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3 text-xs">
              <div className="w-10 h-10 rounded-2xl bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mb-2">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-[#143626]">
                Phone & WhatsApp Desk
              </h3>
              <p className="text-gray-600">
                Call or WhatsApp our support team directly for order verification:
              </p>
              <a
                href="tel:+919380048373"
                className="font-mono text-sm font-bold text-[#2D6A4F] hover:underline block"
              >
                +91 93800 48373
              </a>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3 text-xs">
              <div className="w-10 h-10 rounded-2xl bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mb-2">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-[#143626]">
                Operating Hours
              </h3>
              <p className="text-gray-600">
                Monday – Saturday: 9:30 AM – 8:30 PM (IST) <br />
                Sunday: Closed for farm dispatch consolidation
              </p>
            </div>
          </div>

          {/* Right: Interactive Message Form */}
          <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="font-serif font-bold text-2xl text-[#143626] mb-2">
              Send Us a Message
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Our customer happiness desk in Coimbatore reviews every note personally.
            </p>

            {submitted ? (
              <div className="p-8 bg-[#D8F3DC]/60 border border-[#52B788]/40 rounded-3xl text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-[#2D6A4F] mx-auto mb-2" />
                <h3 className="font-serif font-bold text-lg text-[#143626]">Thank You!</h3>
                <p className="text-xs text-gray-600">
                  Your inquiry has been sent to support@thenaturalfood.in. We will respond promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Anand Sivakumar"
                      className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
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
                      className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="anand@example.com"
                      className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 font-semibold text-gray-800 focus:outline-none"
                    >
                      <option>Order Assistance & Delivery</option>
                      <option>Corporate & Wedding Gifting</option>
                      <option>Wholesale & Bulk Supply</option>
                      <option>Product Quality & Storage Feedback</option>
                      <option>Other Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you're looking for or share details regarding your order..."
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E6BE58]" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
