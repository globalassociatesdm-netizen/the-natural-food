"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Truck,
  Search,
  CheckCircle2,
  Clock,
  Package,
  MapPin,
  ExternalLink,
  Phone,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { initialOrders } from "@/data/mockData";
import { Order, OrderStatus } from "@/types";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get("orderId") || "";

  const [searchOrderNumber, setSearchOrderNumber] = useState(initialOrderId);
  const [searchContact, setSearchContact] = useState("");
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (initialOrderId) {
      handleSearch(initialOrderId);
    }
  }, [initialOrderId]);

  const handleSearch = (targetId?: string) => {
    const query = (targetId || searchOrderNumber).trim().toUpperCase();
    setHasSearched(true);
    if (!query) return;

    try {
      const savedOrdersRaw = localStorage.getItem("tnf_orders");
      const allOrders: Order[] = savedOrdersRaw ? JSON.parse(savedOrdersRaw) : initialOrders;
      const match = allOrders.find(
        (o) =>
          o.orderNumber.toUpperCase() === query ||
          o.id.toUpperCase() === query ||
          (o.shipment.awb && o.shipment.awb.toUpperCase() === query)
      );
      setFoundOrder(match || null);
    } catch {
      setFoundOrder(initialOrders[0]);
    }
  };

  const statusSteps: { key: OrderStatus; label: string; desc: string }[] = [
    { key: "confirmed", label: "Order Confirmed", desc: "Payment verified & received" },
    { key: "processing", label: "Freshly Packed", desc: "Hermetically sealed in Coimbatore" },
    { key: "shipped", label: "Handed to Courier", desc: "Dispatched with AWB tracking" },
    { key: "out_for_delivery", label: "Out for Delivery", desc: "Van on route to your address" },
    { key: "delivered", label: "Delivered", desc: "Handed over safely" },
  ];

  const getStepStatus = (stepKey: OrderStatus, currentStatus: OrderStatus) => {
    const orderIndexMap: Record<string, number> = {
      pending_payment: 0,
      confirmed: 1,
      processing: 2,
      packed: 2,
      shipped: 3,
      out_for_delivery: 4,
      delivered: 5,
    };
    const currentIdx = orderIndexMap[currentStatus] ?? 1;
    const stepIdx = orderIndexMap[stepKey] ?? 1;

    if (currentIdx > stepIdx) return "completed";
    if (currentIdx === stepIdx) return "active";
    return "upcoming";
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-[#143626]/10 text-[#2D6A4F] px-3.5 py-1 rounded-full text-xs font-semibold mb-3">
            <Truck className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Real-Time Shipment Tracking</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#143626] mb-2">
            Track Your Fresh Harvest
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Enter your Order Number or AWB tracking number to inspect the live dispatch status from our Coimbatore fulfillment hub.
          </p>
        </div>

        {/* Tracking Search Input Card */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm mb-10 max-w-2xl mx-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <input
                type="text"
                required
                value={searchOrderNumber}
                onChange={(e) => setSearchOrderNumber(e.target.value)}
                placeholder="e.g. TNF-2026-1001 or AWB number"
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-2xl pl-10 pr-4 py-3 text-xs uppercase font-mono tracking-wider focus:outline-none focus:border-[#2D6A4F]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2"
            >
              <span>Track Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo suggestions */}
          <div className="flex items-center gap-2 mt-4 text-[11px] text-gray-500 flex-wrap justify-center">
            <span>Try sample order:</span>
            <button
              type="button"
              onClick={() => {
                setSearchOrderNumber("TNF-2026-1001");
                handleSearch("TNF-2026-1001");
              }}
              className="font-mono text-[#2D6A4F] font-bold hover:underline bg-[#D8F3DC]/40 px-2 py-0.5 rounded"
            >
              TNF-2026-1001 (Shipped)
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchOrderNumber("TNF-2026-1002");
                handleSearch("TNF-2026-1002");
              }}
              className="font-mono text-[#2D6A4F] font-bold hover:underline bg-[#D8F3DC]/40 px-2 py-0.5 rounded"
            >
              TNF-2026-1002 (Packing)
            </button>
          </div>
        </div>

        {/* Results Display */}
        {foundOrder ? (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* High-level status banner */}
            <div className="bg-[#143626] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#D4AF37]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#E6BE58] block mb-1">
                  Active Shipment Status
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold capitalize">
                  {foundOrder.orderStatus.replace("_", " ")}
                </h2>
                <p className="text-xs text-gray-300 mt-1">
                  Dispatched via <strong>{foundOrder.shipment.courierName || "Express Courier"}</strong> • AWB:{" "}
                  <span className="font-mono text-[#E6BE58]">{foundOrder.shipment.awb || "AWB-IN-PROGRESS"}</span>
                </p>
              </div>

              <div className="text-left md:text-right">
                <span className="text-[11px] text-gray-400 block">Expected Arrival:</span>
                <span className="font-serif text-lg font-bold text-white">
                  {foundOrder.shipment.estimatedDeliveryDate
                    ? new Date(foundOrder.shipment.estimatedDeliveryDate).toLocaleDateString("en-IN", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "Within 2 - 3 Days"}
                </span>
                {foundOrder.shipment.trackingUrl && (
                  <a
                    href={foundOrder.shipment.trackingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#E6BE58] hover:underline mt-1 font-semibold"
                  >
                    <span>Carrier Portal</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Visual Step-by-Step Progress Timeline */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-xs">
              <h3 className="font-serif font-bold text-base text-[#143626] mb-8 pb-4 border-b border-gray-100">
                Shipment Progression
              </h3>

              <div className="relative">
                {/* Horizontal progress bar for desktop */}
                <div className="hidden md:grid grid-cols-5 gap-4 relative">
                  {statusSteps.map((step, idx) => {
                    const st = getStepStatus(step.key, foundOrder.orderStatus);
                    return (
                      <div key={step.key} className="flex flex-col items-center text-center relative">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs mb-3 z-10 transition shadow-md ${
                            st === "completed"
                              ? "bg-[#2D6A4F] text-white"
                              : st === "active"
                              ? "bg-[#C59B27] text-white ring-4 ring-[#E6BE58]/30"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {st === "completed" ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            idx + 1
                          )}
                        </div>
                        <h4 className="font-bold text-xs text-[#143626] mb-1">
                          {step.label}
                        </h4>
                        <p className="text-[11px] text-gray-500 leading-tight">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Vertical timeline for mobile */}
                <div className="md:hidden space-y-6">
                  {statusSteps.map((step, idx) => {
                    const st = getStepStatus(step.key, foundOrder.orderStatus);
                    return (
                      <div key={step.key} className="flex items-start gap-4">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${
                            st === "completed"
                              ? "bg-[#2D6A4F] text-white"
                              : st === "active"
                              ? "bg-[#C59B27] text-white"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {st === "completed" ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            idx + 1
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-[#143626]">
                            {step.label}
                          </h4>
                          <p className="text-[11px] text-gray-500">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Event Timestamp Audit Log */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xs">
              <h3 className="font-serif font-bold text-base text-[#143626] mb-4 pb-3 border-b border-gray-100">
                Detailed Activity Log
              </h3>
              <div className="space-y-4">
                {foundOrder.statusTimeline.map((ev, i) => (
                  <div key={i} className="flex items-start gap-4 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F] mt-1.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-gray-800">{ev.title}</h4>
                        <span className="font-mono text-gray-400 text-[11px]">
                          {new Date(ev.timestamp).toLocaleString("en-IN", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p className="text-gray-600 mt-0.5">{ev.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Destination & Contact Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xs text-xs space-y-2">
                <span className="font-bold text-[#2D6A4F] uppercase tracking-wider block text-[11px]">
                  Shipping Destination
                </span>
                <p className="font-bold text-gray-900 text-sm">
                  {foundOrder.shippingAddress.fullName}
                </p>
                <p className="text-gray-600">
                  {foundOrder.shippingAddress.streetAddress}, {foundOrder.shippingAddress.city},{" "}
                  {foundOrder.shippingAddress.state} - {foundOrder.shippingAddress.pincode}
                </p>
                <p className="text-gray-500 font-mono">
                  Phone: {foundOrder.shippingAddress.phone}
                </p>
              </div>

              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xs text-xs flex flex-col justify-between">
                <div>
                  <span className="font-bold text-[#2D6A4F] uppercase tracking-wider block text-[11px] mb-2">
                    Need Dispatch Assistance?
                  </span>
                  <p className="text-gray-600 mb-3">
                    Our Coimbatore fulfillment team is available directly over phone and WhatsApp for immediate shipment updates.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="tel:+919380048373"
                    className="flex-1 text-center bg-[#143626] text-white py-2.5 rounded-xl font-bold hover:bg-[#2D6A4F] transition"
                  >
                    Call Support
                  </a>
                  <a
                    href="mailto:support@thenaturalfood.in"
                    className="flex-1 text-center border border-gray-300 py-2.5 rounded-xl font-semibold hover:bg-gray-50 text-gray-700 transition"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : hasSearched ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center max-w-lg mx-auto shadow-sm">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-[#143626] mb-1">
              Order Reference Not Found
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              We could not find an order matching &quot;{searchOrderNumber}&quot;. Please verify the order number from your confirmation email or SMS.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setSearchOrderNumber("")}
                className="bg-[#143626] text-white px-6 py-2 rounded-xl text-xs font-semibold"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center text-sm font-semibold text-[#143626]">Loading Tracking Portal...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
