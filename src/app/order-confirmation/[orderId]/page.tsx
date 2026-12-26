"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Truck,
  Printer,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  FileText,
  MapPin,
  Calendar,
  Phone,
  Mail,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { initialOrders, initialStoreSettings } from "@/data/mockData";
import { Order } from "@/types";

export default function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const resolvedParams = use(params);
  const orderId = resolvedParams.orderId;

  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#2D6A4F", "#D4AF37", "#52B788", "#FAF8F5"],
      });
    } catch {
      // Confetti fallback
    }

    // Lookup order in localStorage or mock data
    try {
      const savedOrdersRaw = localStorage.getItem("tnf_orders");
      const savedOrders: Order[] = savedOrdersRaw ? JSON.parse(savedOrdersRaw) : initialOrders;
      const found = savedOrders.find(
        (o) => o.orderNumber === orderId || o.id === orderId
      );
      if (found) {
        setOrder(found);
      } else {
        // Fallback default demonstration order
        setOrder(initialOrders[0]);
      }
    } catch {
      setOrder(initialOrders[0]);
    }
  }, [orderId]);

  const handlePrint = () => {
    window.print();
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center text-sm font-semibold text-[#143626]">
        Loading Order Confirmation...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <div className="print:hidden">
        <AnnouncementBar />
        <Header />
      </div>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Success Card Header */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 mb-8 text-center print:shadow-none print:border-none">
          <div className="w-16 h-16 rounded-full bg-[#143626] text-[#52B788] flex items-center justify-center mx-auto mb-4 shadow-lg animate-pulse-glow">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-[#2D6A4F] block mb-1">
            Order Confirmed & Sealed
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#143626] mb-2">
            Thank you, {order.customer.name}!
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto mb-6">
            Your natural harvest order has been placed successfully. A confirmation receipt has been dispatched to <strong>{order.customer.email}</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            <div className="bg-[#FAF8F5] border border-gray-200 px-4 py-2 rounded-xl">
              <span className="text-gray-500">Order Number:</span>{" "}
              <strong className="font-mono text-[#143626]">{order.orderNumber}</strong>
            </div>
            <div className="bg-[#FAF8F5] border border-gray-200 px-4 py-2 rounded-xl">
              <span className="text-gray-500">Tax Invoice:</span>{" "}
              <strong className="font-mono text-[#143626]">{order.invoiceNumber}</strong>
            </div>
            <div className="bg-[#D8F3DC] text-[#143626] px-4 py-2 rounded-xl font-bold">
              Payment Status: {order.paymentStatus.toUpperCase()}
            </div>
          </div>
        </div>

        {/* GST Invoice Printable Template Section */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-10 mb-8 print:border-none print:p-0">
          {/* Invoice Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start pb-8 border-b border-gray-200 gap-6">
            <div>
              <img
                src="/images/logo.webp"
                alt="The Natural Food"
                className="h-10 w-auto object-contain mb-3"
              />
              <h2 className="font-serif font-bold text-sm text-[#143626]">
                The Natural Food
              </h2>
              <p className="text-[11px] text-gray-500 max-w-xs leading-relaxed">
                5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002, India
              </p>
              <p className="text-[11px] text-gray-500 mt-1">
                <strong>GSTIN:</strong> {initialStoreSettings.gstin} | <strong>State:</strong> Tamil Nadu (Code: 33)
              </p>
            </div>

            <div className="text-left sm:text-right text-xs">
              <span className="bg-[#143626] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-block mb-2">
                Tax Invoice / Bill of Supply
              </span>
              <p className="text-gray-600">
                <strong>Invoice No:</strong> {order.invoiceNumber}
              </p>
              <p className="text-gray-600">
                <strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </p>
              <p className="text-gray-600">
                <strong>Order Ref:</strong> {order.orderNumber}
              </p>
            </div>
          </div>

          {/* Customer & Delivery Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-gray-200 text-xs">
            <div>
              <h3 className="font-bold text-gray-800 uppercase tracking-wider text-[11px] mb-2 text-[#2D6A4F]">
                Billed To & Delivered To:
              </h3>
              <p className="font-bold text-gray-900">{order.shippingAddress.fullName}</p>
              <p className="text-gray-600">{order.shippingAddress.streetAddress}</p>
              {order.shippingAddress.landmark && (
                <p className="text-gray-600">{order.shippingAddress.landmark}</p>
              )}
              <p className="text-gray-600">
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
              </p>
              <p className="text-gray-600 mt-1 font-mono">{order.shippingAddress.phone}</p>
            </div>

            <div className="sm:text-right">
              <h3 className="font-bold text-gray-800 uppercase tracking-wider text-[11px] mb-2 text-[#2D6A4F]">
                Shipment & Tracking Details:
              </h3>
              <p className="text-gray-600">
                <strong>Carrier:</strong> {order.shipment.courierName || "Express Air Carrier"}
              </p>
              <p className="text-gray-600">
                <strong>AWB / Tracking No:</strong> {order.shipment.awb || "Generated in 2 Hours"}
              </p>
              <p className="text-gray-600">
                <strong>Estimated Delivery:</strong>{" "}
                {order.shipment.estimatedDeliveryDate
                  ? new Date(order.shipment.estimatedDeliveryDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                  : "Within 2-4 Days"}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="py-6 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] text-gray-700 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Item Description</th>
                  <th className="p-3">HSN Code</th>
                  <th className="p-3 text-right">Pack Size</th>
                  <th className="p-3 text-right">Rate</th>
                  <th className="p-3 text-right">Qty</th>
                  <th className="p-3 text-right">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-600">
                {order.items.map((item, index) => (
                  <tr key={index}>
                    <td className="p-3 font-mono">{index + 1}</td>
                    <td className="p-3">
                      <span className="font-bold text-gray-900 block">{item.name}</span>
                      <span className="text-[10px] text-gray-400 font-mono">SKU: {item.sku}</span>
                    </td>
                    <td className="p-3 font-mono text-gray-500">0802</td>
                    <td className="p-3 text-right font-medium">{item.weight}</td>
                    <td className="p-3 text-right font-mono">₹{item.unitPrice}</td>
                    <td className="p-3 text-right font-mono font-bold text-gray-900">{item.quantity}</td>
                    <td className="p-3 text-right font-mono font-bold text-[#143626]">₹{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Tax Calculation Breakdown */}
          <div className="flex flex-col sm:flex-row justify-between items-start pt-6 border-t border-gray-200 gap-6 text-xs">
            <div className="max-w-xs text-[11px] text-gray-500 leading-relaxed">
              <p>
                <strong>Terms of Supply:</strong> Goods once delivered are guaranteed under our Freshness Pledge.
                Tax is charged under composite 5% GST rate as applicable to edible nuts and dry fruits in India.
              </p>
            </div>

            <div className="w-full sm:w-64 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono font-bold text-gray-800">₹{order.subtotal}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-[#2D6A4F] font-bold">
                  <span>Discount ({order.couponCode || "Coupon"})</span>
                  <span className="font-mono">-₹{order.discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping & Handling</span>
                <span className="font-mono">₹{order.shippingFee}</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-500 pt-1 border-t border-gray-100">
                <span>CGST (2.5%)</span>
                <span className="font-mono">₹{order.gstTax.cgst}</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-500">
                <span>SGST (2.5%)</span>
                <span className="font-mono">₹{order.gstTax.sgst}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#143626] pt-2 border-t border-gray-200">
                <span>Invoice Total</span>
                <span className="font-mono text-lg text-[#143626]">₹{order.totalAmount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handlePrint}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#143626] border border-gray-300 px-6 py-3 rounded-2xl text-xs font-semibold shadow-xs transition cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#2D6A4F]" />
              <span>Print / Save Tax Invoice</span>
            </button>

            <a
              href={`/api/invoice/${encodeURIComponent(order.orderNumber)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#143626] border border-gray-300 px-5 py-3 rounded-2xl text-xs font-semibold shadow-xs transition"
            >
              <FileText className="w-4 h-4 text-[#C59B27]" />
              <span>Open Standalone PDF/HTML</span>
            </a>

            <Link
              href={`/track-order?orderId=${encodeURIComponent(order.orderNumber)}`}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-6 py-3 rounded-2xl text-xs font-bold shadow-md transition"
            >
              <Truck className="w-4 h-4 text-[#E6BE58]" />
              <span>Track Live Delivery</span>
            </Link>
          </div>

          <Link
            href="/shop"
            className="text-xs font-bold text-[#143626] hover:text-[#C59B27] flex items-center gap-1 transition"
          >
            <span>Continue Shopping Nature’s Harvest</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
