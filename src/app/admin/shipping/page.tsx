"use client";

import React, { useState } from "react";
import { Truck, ShieldCheck, Check, Settings, Save } from "lucide-react";
import { initialStoreSettings } from "@/data/mockData";
import { useNotification } from "@/context/NotificationContext";

export default function AdminShippingPage() {
  const { showToast } = useNotification();
  const [baseWeightGrams, setBaseWeightGrams] = useState(
    initialStoreSettings.baseShippingWeightGrams.toString()
  );
  const [baseFee, setBaseFee] = useState(initialStoreSettings.baseShippingFee.toString());
  const [extraStepFee, setExtraStepFee] = useState(
    initialStoreSettings.extraWeightStepFee.toString()
  );
  const [expressFee, setExpressFee] = useState(
    initialStoreSettings.expressShippingFee.toString()
  );
  const [codFee, setCodFee] = useState(initialStoreSettings.codFee.toString());

  const [shiprocketEmail, setShiprocketEmail] = useState("logistics@thenaturalfood.in");
  const [shiprocketToken, setShiprocketToken] = useState("sr_live_token_mock_configured");
  const [autoAwbGenerate, setAutoAwbGenerate] = useState(true);

  const handleSaveShipping = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({
      type: "success",
      title: "Shipping Configuration Saved",
      message: "Delivery fee thresholds and carrier settings updated successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
          Shipping Engine & Carrier Integrations
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Configure weight-based delivery slabs, express air priority fees, COD surcharges and Shiprocket API settings.
        </p>
      </div>

      <form onSubmit={handleSaveShipping} className="space-y-6">
        {/* Core Rules Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Truck className="w-5 h-5 text-[#2D6A4F]" />
            <h2 className="font-serif font-bold text-base text-[#143626]">
              Weight-Based Delivery Charges (Applicable to All Orders)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Base Weight Slab (grams)
              </label>
              <input
                type="number"
                required
                value={baseWeightGrams}
                onChange={(e) => setBaseWeightGrams(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Up to 1000g (1 kg) base tier.
              </span>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Fee Up to 1 kg (₹)
              </label>
              <input
                type="number"
                required
                value={baseFee}
                onChange={(e) => setBaseFee(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Flat ₹100 for packages up to 1 kg.
              </span>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Extra 500g Slab Fee (₹)
              </label>
              <input
                type="number"
                required
                value={extraStepFee}
                onChange={(e) => setExtraStepFee(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                +₹50 per extra 500g above 1 kg.
              </span>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Express Air Surcharge (₹)
              </label>
              <input
                type="number"
                required
                value={expressFee}
                onChange={(e) => setExpressFee(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Optional BlueDart Air priority upgrade.
              </span>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Cash on Delivery (COD) Fee (₹)
              </label>
              <input
                type="number"
                required
                value={codFee}
                onChange={(e) => setCodFee(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Carrier cash verification surcharge.
              </span>
            </div>
          </div>
        </div>

        {/* Shiprocket Indian Carrier Integration */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <ShieldCheck className="w-5 h-5 text-[#2D6A4F]" />
            <h2 className="font-serif font-bold text-base text-[#143626]">
              Shiprocket Logistics Provider Configuration
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Shiprocket Account Email
              </label>
              <input
                type="email"
                value={shiprocketEmail}
                onChange={(e) => setShiprocketEmail(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                Carrier API Bearer Secret
              </label>
              <input
                type="password"
                value={shiprocketToken}
                onChange={(e) => setShiprocketToken(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono"
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={autoAwbGenerate}
                onChange={(e) => setAutoAwbGenerate(e.target.checked)}
                className="rounded text-[#2D6A4F]"
              />
              <span>Automatically generate Delhivery / BlueDart AWB when marking order as Shipped</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#E6BE58]" />
          <span>Save Shipping Configuration</span>
        </button>
      </form>
    </div>
  );
}
