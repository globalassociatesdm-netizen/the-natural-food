"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  User,
  ShoppingBag,
  MapPin,
  Heart,
  LogOut,
  ShieldCheck,
  Truck,
  FileText,
  ArrowRight,
  Plus,
} from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useNotification } from "@/context/NotificationContext";
import { initialOrders } from "@/data/mockData";
import { Order } from "@/types";

export default function AccountOverviewPage() {
  const {
    customer,
    customerLogin,
    customerRegister,
    customerLogout,
    addCustomerAddress,
  } = useAuth();
  const { wishlistCount } = useWishlist();
  const { showToast } = useNotification();

  const [authMode, setAuthMode] = useState<"login" | "register" | "forgot" | "reset">("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginName, setLoginName] = useState("");
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newStreet, setNewStreet] = useState("");
  const [newCity, setNewCity] = useState("Coimbatore");
  const [newState, setNewState] = useState("Tamil Nadu");
  const [newPin, setNewPin] = useState("641002");
  const [newPhone] = useState("+91 93800 48373");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const tokenParam = new URLSearchParams(window.location.search).get("resetToken");
    if (!tokenParam) return;
    queueMicrotask(() => {
      setResetToken(tokenParam);
      setAuthMode("reset");
    });
  }, []);

  useEffect(() => {
    let active = true;
    if (!customer) {
      return;
    }
    (async () => {
      try {
        const res = await fetch("/api/account/orders", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (active && Array.isArray(data.orders) && data.orders.length > 0) {
            setOrders(data.orders);
            return;
          }
        }
      } catch {
        // Fallback to customer-matched orders
      }
      if (active) {
        // Strictly scope local preview orders to the signed-in customer's email
        const localRaw = localStorage.getItem("tnf_orders");
        const pool: Order[] = localRaw ? JSON.parse(localRaw) : initialOrders;
        setOrders(
          pool.filter(
            (o) => o.customer.email.toLowerCase() === customer.email.toLowerCase()
          )
        );
      }
    })();
    return () => {
      active = false;
    };
  }, [customer]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;
    setIsSubmitting(true);
    await customerLogin(loginEmail, loginName || "Valued Patron", loginPhone, loginPassword);
    setIsSubmitting(false);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName || !loginEmail || loginPassword.length < 8) return;
    setIsSubmitting(true);
    await customerRegister(loginName, loginEmail, loginPhone, loginPassword);
    setIsSubmitting(false);
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/password-reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail }),
      });
      const data = await res.json();
      showToast({
        type: res.ok ? "success" : "error",
        title: res.ok ? "Reset Link Sent" : "Reset Failed",
        message: data?.message || data?.error || "Check your email inbox.",
      });
      if (res.ok) setAuthMode("login");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetConfirmSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetToken || newPassword.length < 8) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/password-reset/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: resetToken, newPassword }),
      });
      const data = await res.json();
      showToast({
        type: res.ok ? "success" : "error",
        title: res.ok ? "Password Updated" : "Reset Failed",
        message: data?.message || data?.error || "Please try again.",
      });
      if (res.ok) setAuthMode("login");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    await addCustomerAddress({
      fullName: customer?.name || "Customer",
      phone: newPhone,
      email: customer?.email || "customer@example.com",
      streetAddress: newStreet,
      city: newCity,
      state: newState,
      pincode: newPin,
    });
    setShowAddressModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {!customer ? (
          <div className="max-w-md mx-auto bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
            <div className="w-16 h-16 rounded-full bg-[#143626]/10 text-[#2D6A4F] flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#143626] mb-2">
              {authMode === "register"
                ? "Create Customer Account"
                : authMode === "forgot"
                ? "Forgot Your Password?"
                : authMode === "reset"
                ? "Set New Password"
                : "Sign In to Your Account"}
            </h1>
            <p className="text-xs text-gray-500 mb-6">
              Access your order history, download tax invoices, and save delivery addresses.
            </p>

            <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF8F5] rounded-xl mb-5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className={`py-2 rounded-lg transition ${
                  authMode === "login"
                    ? "bg-[#143626] text-white shadow-xs"
                    : "text-gray-600 hover:text-[#143626]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className={`py-2 rounded-lg transition ${
                  authMode === "register"
                    ? "bg-[#143626] text-white shadow-xs"
                    : "text-gray-600 hover:text-[#143626]"
                }`}
              >
                Create Account
              </button>
            </div>

            {authMode === "login" && (
              <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-gray-700">
                      Password *
                    </label>
                    <button
                      type="button"
                      onClick={() => setAuthMode("forgot")}
                      className="text-[11px] font-semibold text-[#2D6A4F] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md disabled:opacity-60"
                >
                  {isSubmitting ? "Signing In..." : "Sign In"}
                </button>
              </form>
            )}

            {authMode === "register" && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-left">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="e.g. Rathika B"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Password (min 8 characters) *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md disabled:opacity-60"
                >
                  {isSubmitting ? "Creating Account..." : "Create Account"}
                </button>
              </form>
            )}

            {authMode === "forgot" && (
              <form onSubmit={handleForgotSubmit} className="space-y-4 text-left">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Registered Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md disabled:opacity-60"
                >
                  {isSubmitting ? "Sending Link..." : "Send Password Reset Link"}
                </button>
              </form>
            )}

            {authMode === "reset" && (
              <form onSubmit={handleResetConfirmSubmit} className="space-y-4 text-left">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    New Password (min 8 characters) *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#2D6A4F]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md disabled:opacity-60"
                >
                  {isSubmitting ? "Updating..." : "Update Password"}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* User Overview Welcome Banner */}
            <div className="bg-gradient-to-r from-[#0B2318] to-[#1B4332] text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#D4AF37]/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#D4AF37] text-[#0B2318] font-serif font-extrabold text-2xl flex items-center justify-center shadow-lg">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#E6BE58] tracking-widest block">
                    Verified Customer Portal
                  </span>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold">
                    Welcome back, {customer.name}!
                  </h1>
                  <p className="text-xs text-gray-300 font-mono mt-0.5">{customer.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/admin/login"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2 rounded-xl text-xs font-semibold transition"
                >
                  Admin Portal
                </Link>
                <button
                  onClick={customerLogout}
                  className="flex items-center gap-1.5 bg-[#D0473E] hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition shadow-sm"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Account Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-[#143626]/10 text-[#2D6A4F]">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-2xl font-bold text-[#143626]">
                    {orders.length}
                  </span>
                  <span className="text-xs text-gray-500 block">Total Orders Placed</span>
                </div>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-[#C59B27]/10 text-[#C59B27]">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-2xl font-bold text-[#143626]">
                    {wishlistCount}
                  </span>
                  <span className="text-xs text-gray-500 block">Saved Favorites</span>
                </div>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-[#52B788]/10 text-[#52B788]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-2xl font-bold text-[#143626]">
                    {customer.addresses.length}
                  </span>
                  <span className="text-xs text-gray-500 block">Saved Delivery Addresses</span>
                </div>
              </div>
            </div>

            {/* Recent Orders Section */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <h2 className="font-serif font-bold text-lg text-[#143626]">
                  Recent Orders & Invoices
                </h2>
                <Link
                  href="/track-order"
                  className="text-xs font-bold text-[#2D6A4F] hover:underline"
                >
                  Track an Order →
                </Link>
              </div>

              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-5 rounded-2xl border border-gray-100 bg-[#FAF8F5] flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-xs text-[#143626]">
                          {ord.orderNumber}
                        </span>
                        <span className="bg-[#D8F3DC] text-[#2D6A4F] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                          {ord.orderStatus.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Placed on {new Date(ord.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} •{" "}
                        {ord.items.length} items • Total:{" "}
                        <strong className="text-gray-900 font-mono">₹{ord.totalAmount}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                      <Link
                        href={`/order-confirmation/${ord.orderNumber}`}
                        className="flex-1 md:flex-none text-center bg-white border border-gray-200 hover:border-gray-400 px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 transition"
                      >
                        View Tax Invoice
                      </Link>
                      <Link
                        href={`/track-order?orderId=${ord.orderNumber}`}
                        className="flex-1 md:flex-none text-center bg-[#143626] hover:bg-[#2D6A4F] text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs"
                      >
                        Track Shipment
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Saved Addresses Section */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <h2 className="font-serif font-bold text-lg text-[#143626]">
                  Saved Addresses
                </h2>
                <button
                  onClick={() => setShowAddressModal(true)}
                  className="flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F] hover:underline"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Address</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customer.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-5 rounded-2xl border border-gray-200/80 bg-[#FAF8F5] relative text-xs text-gray-600 space-y-1"
                  >
                    {addr.isDefault && (
                      <span className="bg-[#143626] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2 inline-block">
                        Default Address
                      </span>
                    )}
                    <h4 className="font-bold text-sm text-[#143626]">{addr.fullName}</h4>
                    <p>{addr.streetAddress}</p>
                    {addr.landmark && <p>{addr.landmark}</p>}
                    <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="font-mono text-gray-500 pt-1">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal to add new address */}
        {showAddressModal && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200">
              <h3 className="font-serif font-bold text-lg text-[#143626] mb-4">
                Add Delivery Address
              </h3>
              <form onSubmit={handleSaveAddress} className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold block mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={newStreet}
                    onChange={(e) => setNewStreet(e.target.value)}
                    placeholder="e.g. 12, West Club Road"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold block mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">PIN Code</label>
                    <input
                      type="text"
                      required
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-3">
                  <button
                    type="submit"
                    className="flex-1 bg-[#143626] text-white py-2.5 rounded-xl font-bold"
                  >
                    Save Address
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddressModal(false)}
                    className="px-4 bg-gray-100 text-gray-700 py-2.5 rounded-xl"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
