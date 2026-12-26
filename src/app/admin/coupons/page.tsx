"use client";

import React, { useState } from "react";
import { Tag, Plus, Check, X, Percent, Calendar } from "lucide-react";
import { initialCoupons } from "@/data/mockData";
import { Coupon } from "@/types";
import { useNotification } from "@/context/NotificationContext";

export default function AdminCouponsPage() {
  const { showToast } = useNotification();
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage");
  const [discountValue, setDiscountValue] = useState("10");
  const [minOrderValue, setMinOrderValue] = useState("499");
  const [description, setDescription] = useState("");

  const toggleCouponStatus = (targetCode: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === targetCode ? { ...c, isActive: !c.isActive } : c))
    );
    showToast({
      type: "success",
      title: "Coupon Status Updated",
      message: `Coupon ${targetCode} toggled.`,
    });
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const newCoupon: Coupon = {
      code: code.trim().toUpperCase(),
      discountType,
      discountValue: Number(discountValue),
      minOrderValue: Number(minOrderValue),
      description: description || `${discountValue}% off on minimum ₹${minOrderValue}`,
      isActive: true,
      expiresAt: "2027-12-31",
      usageCount: 0,
    };

    setCoupons([newCoupon, ...coupons]);
    setIsModalOpen(false);
    showToast({
      type: "success",
      title: "Coupon Activated",
      message: `Promo code ${newCoupon.code} is now live on the storefront.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
            Discount Coupons & Campaigns
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage promotional discount codes, minimum order value gates, and active campaigns.
          </p>
        </div>

        <button
          onClick={() => {
            setCode("");
            setDescription("");
            setIsModalOpen(true);
          }}
          className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#E6BE58]" />
          <span>Create New Coupon</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {coupons.map((c) => (
          <div
            key={c.code}
            className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="bg-[#143626] text-[#E6BE58] font-mono font-bold text-xs px-3 py-1 rounded-xl">
                  {c.code}
                </span>
                <button
                  onClick={() => toggleCouponStatus(c.code)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase cursor-pointer ${
                    c.isActive
                      ? "bg-[#D8F3DC] text-[#2D6A4F]"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {c.isActive ? "Active" : "Inactive"}
                </button>
              </div>

              <h3 className="font-serif font-bold text-base text-[#143626] mb-1">
                {c.discountType === "percentage" ? `${c.discountValue}% OFF` : `Flat ₹${c.discountValue} OFF`}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-4">{c.description}</p>
            </div>

            <div className="pt-3 border-t border-gray-100 text-[11px] text-gray-600 space-y-1">
              <div className="flex justify-between">
                <span>Min Cart Value:</span>
                <span className="font-mono font-bold text-gray-800">₹{c.minOrderValue}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Redemptions:</span>
                <span className="font-mono font-bold text-[#2D6A4F]">{c.usageCount} times</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200">
            <h3 className="font-serif font-bold text-lg text-[#143626] mb-4">
              Create Promotional Coupon
            </h3>
            <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="e.g. DIWALI20"
                  className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono uppercase font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold block mb-1">Discount Type</label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as any)}
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-semibold"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold block mb-1">Discount Value</label>
                  <input
                    type="number"
                    required
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1">Minimum Order Value (₹)</label>
                <input
                  type="number"
                  required
                  value={minOrderValue}
                  onChange={(e) => setMinOrderValue(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Customer Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. 15% festive discount on all nuts"
                  className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2"
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="submit"
                  className="flex-1 bg-[#143626] hover:bg-[#2D6A4F] text-white py-2.5 rounded-xl font-bold"
                >
                  Create & Activate
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
