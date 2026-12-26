"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, User, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AdminUser } from "@/types";

export default function AdminLoginPage() {
  const router = useRouter();
  const { adminLogin, adminUser } = useAuth();

  const [email, setEmail] = useState("admin@thenaturalfood.in");
  const [password, setPassword] = useState("admin123");
  const [selectedRole, setSelectedRole] = useState<AdminUser["role"]>("super_admin");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please provide administrator credentials.");
      return;
    }
    const success = await adminLogin(selectedRole, email, password);
    if (success) {
      router.push("/admin");
    } else {
      setError("Invalid email or password for administrator access.");
    }
  };

  const handleQuickRoleLogin = async (role: AdminUser["role"]) => {
    setError("");
    const roleEmailMap: Record<AdminUser["role"], string> = {
      super_admin: "admin@thenaturalfood.in",
      store_manager: "karthik@thenaturalfood.in",
      finance_manager: "finance@thenaturalfood.in",
      order_manager: "orders@thenaturalfood.in",
      inventory_manager: "admin@thenaturalfood.in",
    };
    const success = await adminLogin(role, roleEmailMap[role], password);
    if (success) {
      router.push("/admin");
    } else {
      setError("Quick sign-in failed. Verify password for this administrator account.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B2318] via-[#143626] to-[#081C15] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#D4AF37]/30">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-4">
            <img
              src="/images/logo.webp"
              alt="The Natural Food"
              className="h-10 w-auto mx-auto object-contain"
            />
          </Link>
          <div className="inline-flex items-center gap-1.5 bg-[#143626]/10 text-[#2D6A4F] px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Store Operations Portal</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#143626]">
            Administrator Sign In
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Access inventory, fulfillment, product costing & GST records.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-gray-700 block mb-1">
              Admin Role / Permission Level
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as AdminUser["role"])}
              className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 font-semibold text-[#143626] focus:outline-none focus:border-[#2D6A4F]"
            >
              <option value="super_admin">Super Administrator (Full Store Access)</option>
              <option value="store_manager">Store Manager (Products & Orders)</option>
              <option value="order_manager">Order Fulfillment Desk (Shipments & AWB)</option>
              <option value="inventory_manager">Inventory Manager (Stock & Replenishment)</option>
              <option value="finance_manager">Finance Manager (Costing, Margins & GST)</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">
              Administrator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 mt-2 cursor-pointer"
          >
            <span>Enter Admin Dashboard</span>
            <ArrowRight className="w-4 h-4 text-[#E6BE58]" />
          </button>
        </form>

        {/* Quick Demo Access Bar */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <span className="text-[11px] font-semibold text-gray-400 block mb-3 uppercase tracking-wider">
            Quick One-Click Demo Access
          </span>
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => handleQuickRoleLogin("super_admin")}
              className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EBE5DF] text-[#143626] text-[11px] font-semibold border border-gray-200 transition"
            >
              Super Admin
            </button>
            <button
              onClick={() => handleQuickRoleLogin("finance_manager")}
              className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EBE5DF] text-[#143626] text-[11px] font-semibold border border-gray-200 transition"
            >
              Finance / Costing
            </button>
            <button
              onClick={() => handleQuickRoleLogin("order_manager")}
              className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EBE5DF] text-[#143626] text-[11px] font-semibold border border-gray-200 transition"
            >
              Order Desk
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-gray-500 hover:text-[#143626] transition font-medium"
          >
            ← Return to Public Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
