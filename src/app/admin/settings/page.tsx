"use client";

import React, { useState } from "react";
import { Settings, Save, ShieldCheck, MapPin, Key, Mail, Phone, DollarSign } from "lucide-react";
import { initialStoreSettings } from "@/data/mockData";
import { ORDER_INVOICE_ADMIN_EMAILS } from "@/lib/notifications";
import { useNotification } from "@/context/NotificationContext";

export default function AdminSettingsPage() {
  const { showToast } = useNotification();
  const [storeName, setStoreName] = useState(initialStoreSettings.storeName);
  const [phone, setPhone] = useState(initialStoreSettings.phone);
  const [email, setEmail] = useState(initialStoreSettings.email);
  const [street, setStreet] = useState(initialStoreSettings.address.street);
  const [area, setArea] = useState(initialStoreSettings.address.area);
  const [city, setCity] = useState(initialStoreSettings.address.city);
  const [state, setState] = useState(initialStoreSettings.address.state);
  const [pincode, setPincode] = useState(initialStoreSettings.address.pincode);
  const [gstin, setGstin] = useState(initialStoreSettings.gstin);
  const [currency, setCurrency] = useState(initialStoreSettings.currency);
  const [razorpayKey, setRazorpayKey] = useState("rzp_test_7NaturalFood2026");
  const [resendApiKey, setResendApiKey] = useState("re_prod_naturalfood_token");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({
      type: "success",
      title: "Store Settings Saved",
      message: "Business details and third-party credentials updated.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
          Store Settings & Configuration
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Registered business identity in Coimbatore, tax identification, and payment gateway keys.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Business Identity */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <MapPin className="w-5 h-5 text-[#2D6A4F]" />
            <h2 className="font-serif font-bold text-base text-[#143626]">
              Business Registration & Location
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Store Legal Name</label>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-bold"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">GSTIN Number</label>
              <input
                type="text"
                required
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold text-[#2D6A4F]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="font-semibold text-gray-700 block mb-1">Street Address</label>
              <input
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Area / Suburb</label>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">City</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">State</label>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Postal Code (PIN)</label>
              <input
                type="text"
                required
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
              />
            </div>
          </div>
        </div>

        {/* Support & Contacts */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Phone className="w-5 h-5 text-[#2D6A4F]" />
            <h2 className="font-serif font-bold text-base text-[#143626]">
              Customer Communications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Customer Support Phone</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Support Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Payment & Email Provider Keys */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Key className="w-5 h-5 text-[#2D6A4F]" />
            <h2 className="font-serif font-bold text-base text-[#143626]">
              Payment Gateway & Transactional Email Keys
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Razorpay Key ID (Environment: RAZORPAY_KEY_ID)
              </label>
              <input
                type="text"
                value={razorpayKey}
                onChange={(e) => setRazorpayKey(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Resend Email API Key (Environment: RESEND_API_KEY)
              </label>
              <input
                type="password"
                value={resendApiKey}
                onChange={(e) => setResendApiKey(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono"
              />
            </div>
          </div>

          <div className="bg-[#FAF8F5] border border-gray-200 rounded-2xl p-4 text-xs text-gray-600">
            <span className="font-semibold text-[#143626] block mb-1">
              Invoice & Order Confirmation Recipients
            </span>
            <span>
              Automatically dispatched to the <strong>Customer Email</strong> + admin copies:{" "}
              <span className="font-mono text-[#143626]">
                {ORDER_INVOICE_ADMIN_EMAILS.join(", ")}
              </span>
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#E6BE58]" />
          <span>Save Store Configuration</span>
        </button>
      </form>
    </div>
  );
}
