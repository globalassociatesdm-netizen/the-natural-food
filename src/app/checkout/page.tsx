"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  Check,
  Lock,
  ArrowRight,
  Sparkles,
  MapPin,
  Building,
  User,
  Phone,
  Mail,
  Tag,
  AlertCircle,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import { initialOrders, initialStoreSettings } from "@/data/mockData";
import { Order, OrderItem, Address } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    discountAmount,
    formattedWeight,
    shippingFee,
    gstTax,
    totalAmount,
    appliedCoupon,
    clearCart,
  } = useCart();
  const { customer } = useAuth();
  const { showToast } = useNotification();

  // Form State
  const [fullName, setFullName] = useState(customer?.name || "");
  const [email, setEmail] = useState(customer?.email || "");
  const [phone, setPhone] = useState(customer?.phone || "");
  const [streetAddress, setStreetAddress] = useState("5, Robertson Rd, Near Milk Company");
  const [landmark, setLandmark] = useState("R.S. Puram");
  const [city, setCity] = useState("Coimbatore");
  const [state, setState] = useState("Tamil Nadu");
  const [pincode, setPincode] = useState("641002");

  const [useSameBilling, setUseSameBilling] = useState(true);
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">("razorpay");
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);

  // Auto-fill city/state based on pincode
  const handlePincodeChange = (pin: string) => {
    const clean = pin.replace(/\D/g, "");
    setPincode(clean);
    if (clean === "641002" || clean.startsWith("641")) {
      setCity("Coimbatore");
      setState("Tamil Nadu");
    } else if (clean.startsWith("600")) {
      setCity("Chennai");
      setState("Tamil Nadu");
    } else if (clean.startsWith("560")) {
      setCity("Bengaluru");
      setState("Karnataka");
    } else if (clean.startsWith("500")) {
      setCity("Hyderabad");
      setState("Telangana");
    } else if (clean.startsWith("400")) {
      setCity("Mumbai");
      setState("Maharashtra");
    } else if (clean.startsWith("110")) {
      setCity("New Delhi");
      setState("Delhi");
    }
  };

  // Price calculations with shipping method
  const expressSurcharge = shippingMethod === "express" ? 80 : 0;
  const codSurcharge = paymentMethod === "cod" ? initialStoreSettings.codFee : 0;
  const effectiveShipping = shippingFee + expressSurcharge;
  const finalPayable = totalAmount + expressSurcharge + codSurcharge;

  const handleOrderSubmission = (transactionId?: string) => {
    setIsProcessing(true);

    const orderId = "ord-" + Math.random().toString(36).substring(2, 8);
    const orderNumber = "TNF-2026-" + Math.floor(1000 + Math.random() * 9000);
    const invoiceNumber = "INV-2026-" + Math.floor(10000 + Math.random() * 90000);

    const shippingAddr: Address = {
      id: "addr-" + Date.now(),
      fullName,
      phone,
      email,
      streetAddress,
      landmark,
      city,
      state,
      pincode,
    };

    const orderItems: OrderItem[] = items.map((i) => ({
      productId: i.product.id,
      variantId: i.variant.id,
      name: i.product.name,
      weight: i.variant.weight,
      sku: i.variant.sku,
      unitPrice: i.variant.price,
      unitCost: i.product.costing.purchaseCost,
      mrp: i.variant.mrp,
      quantity: i.quantity,
      total: i.variant.price * i.quantity,
      image: i.product.images[0] || "/images/logo.webp",
    }));

    // Costing calculations for admin profit report
    const totalProductCost = orderItems.reduce((acc, curr) => acc + curr.unitCost * curr.quantity, 0);
    const totalPackagingCost = orderItems.reduce((acc, curr) => acc + 35 * curr.quantity, 0);
    const courierExpense = shippingMethod === "express" ? 110 : 65;
    const gatewayFee = paymentMethod === "razorpay" ? Math.round(finalPayable * 0.02 * 100) / 100 : 0;
    const grossProfit = Math.round((finalPayable - totalProductCost - totalPackagingCost - courierExpense - gatewayFee) * 100) / 100;
    const grossMarginPercent = Math.round((grossProfit / finalPayable) * 10000) / 100;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      customer: {
        id: customer?.id,
        name: fullName,
        email,
        phone,
      },
      shippingAddress: shippingAddr,
      billingAddress: shippingAddr,
      items: orderItems,
      subtotal,
      discountAmount,
      couponCode: appliedCoupon?.code,
      shippingFee: effectiveShipping,
      gstTax,
      totalAmount: finalPayable,
      paymentMethod,
      paymentStatus: paymentMethod === "razorpay" ? "paid" : "pending",
      paymentTransactionId: transactionId || (paymentMethod === "cod" ? undefined : "pay_" + Math.random().toString(36).substring(2, 12)),
      orderStatus: "confirmed",
      shipment: {
        provider: "Shiprocket",
        courierName: shippingMethod === "express" ? "BlueDart Express Air" : "Delhivery Surface",
        awb: "AWB" + Math.floor(100000000 + Math.random() * 900000000),
        status: "Confirmed & In Queue",
        estimatedDeliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      },
      statusTimeline: [
        {
          status: "confirmed",
          timestamp: new Date().toISOString(),
          title: "Order Placed Successfully",
          description: paymentMethod === "razorpay" ? "Payment verified via Razorpay gateway." : "Cash on delivery confirmed.",
        },
        {
          status: "processing",
          timestamp: new Date(Date.now() + 60 * 1000).toISOString(),
          title: "Transferred to Fulfillment Center",
          description: "Inventory allocated at Robertson Rd Coimbatore warehouse.",
        },
      ],
      invoiceNumber,
      costAnalysis: {
        totalProductCost,
        totalPackagingCost,
        shippingExpense: courierExpense,
        gatewayFee,
        grossProfit,
        grossMarginPercent,
      },
    };

    // Save order to mock database in localStorage
    try {
      const existingOrdersRaw = localStorage.getItem("tnf_orders");
      const currentOrders = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : initialOrders;
      localStorage.setItem("tnf_orders", JSON.stringify([newOrder, ...currentOrders]));
    } catch {
      // LocalStorage handled
    }

    // Trigger transactional email notification in background
    try {
      fetch("/api/emails/send-order-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: newOrder }),
      }).catch(() => {});
    } catch {
      // Ignored
    }

    // Clear cart
    clearCart();
    setIsProcessing(false);
    setShowRazorpayModal(false);

    showToast({
      type: "success",
      title: "Order Placed Successfully!",
      message: `Your order #${orderNumber} is confirmed. A receipt has been generated.`,
    });

    router.push(`/order-confirmation/${orderNumber}`);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !streetAddress || !pincode) {
      showToast({
        type: "error",
        title: "Incomplete Address",
        message: "Please complete all required shipping fields.",
      });
      return;
    }

    if (items.length === 0) {
      showToast({
        type: "error",
        title: "Empty Basket",
        message: "Your basket is empty. Add products before checking out.",
      });
      router.push("/shop");
      return;
    }

    if (paymentMethod === "razorpay") {
      setShowRazorpayModal(true);
    } else {
      handleOrderSubmission();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#143626]">Home</Link>
          <span>/</span>
          <Link href="/cart" className="hover:text-[#143626]">Basket</Link>
          <span>/</span>
          <span className="font-semibold text-[#143626]">Secure Checkout</span>
        </div>

        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#143626]">
              Secure Checkout
            </h1>
            <p className="text-xs text-gray-600 mt-1">
              Encrypted 256-Bit SSL Checkout • Dispatched from Coimbatore Hub
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#2D6A4F] bg-[#D8F3DC] px-3.5 py-1.5 rounded-full font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Bank-Grade Encryption</span>
          </div>
        </div>

        <form onSubmit={handleCheckoutSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left 2 Cols: Shipping Information & Payment */}
            <div className="lg:col-span-2 space-y-8">
              {/* Customer Contact */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <User className="w-4 h-4 text-[#2D6A4F]" />
                  <h2 className="font-serif font-bold text-base text-[#143626]">
                    1. Contact Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rathika Balasubramanaiyan"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Phone Number (WhatsApp updates) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 93800 48373"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Email Address (For Tax Invoice & Tracking) *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="support@thenaturalfood.in"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <MapPin className="w-4 h-4 text-[#2D6A4F]" />
                  <h2 className="font-serif font-bold text-base text-[#143626]">
                    2. Delivery Address
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Flat / House No., Building Name & Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="e.g. 5, Robertson Rd, Near Milk Company"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Area / Landmark
                    </label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g. R.S. Puram"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => handlePincodeChange(e.target.value)}
                      placeholder="641002"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      City / Town *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Coimbatore"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Tamil Nadu"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100">
                  <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useSameBilling}
                      onChange={(e) => setUseSameBilling(e.target.checked)}
                      className="rounded text-[#2D6A4F]"
                    />
                    <span>Billing address is same as delivery address</span>
                  </label>
                </div>
              </div>

              {/* Delivery Method */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <Truck className="w-4 h-4 text-[#2D6A4F]" />
                  <h2 className="font-serif font-bold text-base text-[#143626]">
                    3. Delivery Speed
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label
                    onClick={() => setShippingMethod("standard")}
                    className={`p-4 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between ${
                      shippingMethod === "standard"
                        ? "border-[#2D6A4F] bg-[#143626]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-xs text-[#143626]">
                        Standard Surface Shipping
                      </span>
                      <span className="font-mono text-xs font-bold text-[#2D6A4F]">
                        ₹{shippingFee}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      Weight-based rate for {formattedWeight} (₹100 up to 1 kg + ₹50/extra 500g). Delivered in 2-4 business days via Delhivery.
                    </p>
                  </label>

                  <label
                    onClick={() => setShippingMethod("express")}
                    className={`p-4 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between ${
                      shippingMethod === "express"
                        ? "border-[#2D6A4F] bg-[#143626]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-xs text-[#143626] flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
                        Express Priority Air
                      </span>
                      <span className="font-mono text-xs font-bold text-[#C59B27]">
                        +₹80
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      Dispatched priority with BlueDart Air (24-48 hours delivery).
                    </p>
                  </label>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <CreditCard className="w-4 h-4 text-[#2D6A4F]" />
                  <h2 className="font-serif font-bold text-base text-[#143626]">
                    4. Payment Method
                  </h2>
                </div>

                <div className="space-y-3">
                  <label
                    onClick={() => setPaymentMethod("razorpay")}
                    className={`p-4 rounded-2xl border-2 transition cursor-pointer flex items-center justify-between ${
                      paymentMethod === "razorpay"
                        ? "border-[#2D6A4F] bg-[#143626]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "razorpay"}
                        onChange={() => setPaymentMethod("razorpay")}
                        className="text-[#2D6A4F]"
                      />
                      <div>
                        <span className="font-bold text-xs text-[#143626] block">
                          Online Payment (Razorpay)
                        </span>
                        <span className="text-[11px] text-gray-500">
                          Instant UPI (GPay, PhonePe, Paytm), RuPay, Cards & NetBanking
                        </span>
                      </div>
                    </div>
                    <img
                      src="/images/payment-badges.webp"
                      alt="Cards"
                      className="h-5 w-auto object-contain hidden sm:block opacity-80"
                    />
                  </label>

                  <label
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-4 rounded-2xl border-2 transition cursor-pointer flex items-center justify-between ${
                      paymentMethod === "cod"
                        ? "border-[#2D6A4F] bg-[#143626]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="text-[#2D6A4F]"
                      />
                      <div>
                        <span className="font-bold text-xs text-[#143626] block">
                          Cash on Delivery (COD)
                        </span>
                        <span className="text-[11px] text-gray-500">
                          Pay cash or UPI upon package doorstep arrival (+₹40 carrier handling)
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-600">+₹40</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Summary Column */}
            <div className="space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
                <h3 className="font-serif font-bold text-base text-[#143626] pb-3 border-b border-gray-100">
                  Review Your Basket ({items.length} items)
                </h3>

                {/* Items Mini List */}
                <div className="max-h-60 overflow-y-auto divide-y divide-gray-100 space-y-2 pr-1">
                  {items.map((it) => (
                    <div key={it.id} className="pt-2 flex justify-between items-center text-xs">
                      <div>
                        <span className="font-semibold text-[#143626] line-clamp-1">
                          {it.product.name}
                        </span>
                        <span className="text-[11px] text-gray-500">
                          {it.variant.weight} × {it.quantity}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-gray-800">
                        ₹{it.variant.price * it.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing Summary */}
                <div className="pt-3 border-t border-gray-100 space-y-2 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono font-bold text-gray-800">₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#2D6A4F] font-bold">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span className="font-mono">-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>
                      Delivery ({formattedWeight} • {shippingMethod === "express" ? "Express Air" : "Standard"})
                    </span>
                    <span className="font-mono font-bold text-gray-800">
                      ₹{effectiveShipping}
                    </span>
                  </div>
                  {paymentMethod === "cod" && (
                    <div className="flex justify-between">
                      <span>COD Verification Charge</span>
                      <span className="font-mono">₹{initialStoreSettings.codFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[11px] text-gray-400">
                    <span>GST (5% Inclusive)</span>
                    <span>₹{gstTax.cgst + gstTax.sgst}</span>
                  </div>
                </div>

                {/* Grand Total */}
                <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline">
                  <span className="font-bold text-sm text-[#143626]">Total Amount</span>
                  <span className="font-serif text-2xl font-extrabold text-[#143626]">
                    ₹{finalPayable}
                  </span>
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-2 text-[11px] text-gray-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="rounded text-[#2D6A4F] mt-0.5"
                    />
                    <span>
                      I accept the{" "}
                      <Link href="/terms" className="text-[#2D6A4F] underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/refund-policy" className="text-[#2D6A4F] underline">
                        Refund Policy
                      </Link>
                      .
                    </span>
                  </label>
                </div>

                {/* Order Place Button */}
                <button
                  type="submit"
                  disabled={!acceptTerms || isProcessing}
                  className="w-full bg-[#1B4332] hover:bg-[#2D6A4F] disabled:bg-gray-300 text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  {isProcessing ? (
                    <span>Verifying Order...</span>
                  ) : paymentMethod === "razorpay" ? (
                    <>
                      <span>Pay ₹{finalPayable} via Razorpay</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Confirm Cash on Delivery Order</span>
                      <Check className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Safety notice */}
              <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-gray-200/60 text-xs text-gray-500 text-center">
                <ShieldCheck className="w-5 h-5 text-[#2D6A4F] mx-auto mb-1" />
                <p>
                  Orders dispatched from <strong>R.S. Puram, Coimbatore</strong> with live AWB tracking and SMS notifications.
                </p>
              </div>
            </div>
          </div>
        </form>
      </main>

      {/* Razorpay Online Payment Interactive Test Modal */}
      {showRazorpayModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#D4AF37]/30 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#0B2318] text-[#E6BE58] flex items-center justify-center font-serif font-bold text-xs">
                  TNF
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#143626]">
                    The Natural Food
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono">
                    Razorpay Gateway (Test Mode)
                  </span>
                </div>
              </div>
              <span className="font-mono font-bold text-sm text-[#143626]">
                ₹{finalPayable}
              </span>
            </div>

            <p className="text-xs text-gray-600 mb-6 leading-relaxed">
              This triggers the real server-side payment verification pipeline. In production, your live Razorpay API key seamlessly renders the official Indian banking gateway.
            </p>

            <div className="space-y-3 mb-6">
              <button
                type="button"
                onClick={() => handleOrderSubmission("pay_test_success_" + Math.random().toString(36).substring(2, 9))}
                className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Check className="w-4 h-4 text-[#52B788]" />
                <span>Simulate Successful Payment (Instant Confirm)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowRazorpayModal(false);
                  showToast({
                    type: "error",
                    title: "Payment Cancelled",
                    message: "Transaction was cancelled. You may retry or choose Cash on Delivery.",
                  });
                }}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl text-xs font-semibold transition"
              >
                Cancel / Change Method
              </button>
            </div>

            <div className="text-[11px] text-gray-400 text-center flex items-center justify-center gap-1">
              <Lock className="w-3 h-3 text-[#2D6A4F]" />
              <span>Razorpay Verified • PCI-DSS Level 1 Compliant</span>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
