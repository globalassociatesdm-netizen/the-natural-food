"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  ShoppingBag,
  DollarSign,
  Package,
  Layers,
  Truck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Plus,
  Calendar,
  Sparkles,
} from "lucide-react";
import { initialOrders, initialProducts } from "@/data/mockData";
import { Order, Product } from "@/types";

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [timeRange, setTimeRange] = useState<"today" | "month" | "all">("month");

  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem("tnf_orders");
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch {
      // LocalStorage handled
    }
  }, []);

  // Aggregated Analytics
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrdersCount = orders.length;
  const aov = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;

  // Status counts
  const pendingCount = orders.filter((o) => o.orderStatus === "pending_payment" || o.orderStatus === "confirmed").length;
  const processingCount = orders.filter((o) => o.orderStatus === "processing" || o.orderStatus === "packed").length;
  const shippedCount = orders.filter((o) => o.orderStatus === "shipped" || o.orderStatus === "out_for_delivery").length;
  const deliveredCount = orders.filter((o) => o.orderStatus === "delivered").length;

  // Stock inventory alerts (< 50 units)
  const lowStockProducts = products
    .filter((p) => p.variants.some((v) => v.stock < 50))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Top Banner & Date Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
            Store Operations Overview
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time business performance, fulfillment desk & stock health.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-gray-200 shadow-xs text-xs">
          <button
            onClick={() => setTimeRange("today")}
            className={`px-3 py-1.5 rounded-xl font-semibold transition ${
              timeRange === "today"
                ? "bg-[#143626] text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Today
          </button>
          <button
            onClick={() => setTimeRange("month")}
            className={`px-3 py-1.5 rounded-xl font-semibold transition ${
              timeRange === "month"
                ? "bg-[#143626] text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => setTimeRange("all")}
            className={`px-3 py-1.5 rounded-xl font-semibold transition ${
              timeRange === "all"
                ? "bg-[#143626] text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            All Time
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Total Gross Sales
            </span>
            <div className="p-2 rounded-xl bg-[#2D6A4F]/10 text-[#2D6A4F]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-[#143626]">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </span>
            <span className="text-[11px] text-[#2D6A4F] font-semibold block mt-1">
              +18.4% from last month
            </span>
          </div>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Total Orders
            </span>
            <div className="p-2 rounded-xl bg-[#143626]/10 text-[#143626]">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-[#143626]">
              {totalOrdersCount}
            </span>
            <span className="text-[11px] text-gray-500 block mt-1">
              {shippedCount} dispatched, {processingCount} in packing
            </span>
          </div>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Average Order Value
            </span>
            <div className="p-2 rounded-xl bg-[#C59B27]/10 text-[#C59B27]">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-[#143626]">
              ₹{aov}
            </span>
            <span className="text-[11px] text-gray-500 block mt-1">
              Healthy premium basket size
            </span>
          </div>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Stock Attention
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-amber-600">
              {lowStockProducts.length}
            </span>
            <span className="text-[11px] text-gray-500 block mt-1">
              Variants below threshold (50 units)
            </span>
          </div>
        </div>
      </div>

      {/* Fulfillment Status Rail */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-gray-500 font-medium">Pending / Placed</span>
            <span className="font-mono text-xl font-bold text-[#143626] block">{pendingCount}</span>
          </div>
          <span className="w-3 h-3 rounded-full bg-blue-500" />
        </div>

        <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-gray-500 font-medium">Assembly & Packing</span>
            <span className="font-mono text-xl font-bold text-[#143626] block">{processingCount}</span>
          </div>
          <span className="w-3 h-3 rounded-full bg-amber-500" />
        </div>

        <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-gray-500 font-medium">In Transit (AWB Active)</span>
            <span className="font-mono text-xl font-bold text-[#143626] block">{shippedCount}</span>
          </div>
          <span className="w-3 h-3 rounded-full bg-[#2D6A4F]" />
        </div>

        <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-gray-500 font-medium">Successfully Delivered</span>
            <span className="font-mono text-xl font-bold text-[#143626] block">{deliveredCount}</span>
          </div>
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
        </div>
      </div>

      {/* Two Column Section: Recent Orders Table & Low Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
            <div>
              <h2 className="font-serif font-bold text-lg text-[#143626]">
                Recent Orders
              </h2>
              <span className="text-xs text-gray-500">Live fulfillment status</span>
            </div>
            <Link
              href="/admin/orders"
              className="text-xs font-bold text-[#2D6A4F] hover:underline flex items-center gap-1"
            >
              <span>View All Orders</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] text-gray-600 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3">Order #</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Carrier / AWB</th>
                  <th className="p-3 text-right">Amount</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {orders.slice(0, 5).map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FAF8F5]/80 transition">
                    <td className="p-3 font-mono font-bold text-[#143626]">
                      {ord.orderNumber}
                    </td>
                    <td className="p-3">
                      <span className="font-semibold block">{ord.customer.name}</span>
                      <span className="text-[10px] text-gray-400">{ord.shippingAddress.city}</span>
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          ord.orderStatus === "shipped"
                            ? "bg-[#D8F3DC] text-[#2D6A4F]"
                            : ord.orderStatus === "processing"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {ord.orderStatus}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-gray-500">
                      {ord.shipment.awb || "Pending"}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-[#143626]">
                      ₹{ord.totalAmount}
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        href="/admin/orders"
                        className="text-[#2D6A4F] hover:underline font-semibold"
                      >
                        Inspect
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts (1 col) */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h2 className="font-serif font-bold text-lg text-[#143626]">
                Stock Attention
              </h2>
              <Link
                href="/admin/inventory"
                className="text-xs font-bold text-[#2D6A4F] hover:underline"
              >
                Manage
              </Link>
            </div>

            <div className="space-y-4 text-xs">
              {lowStockProducts.map((p) => {
                const minVariant = p.variants.find((v) => v.stock < 50) || p.variants[0];
                return (
                  <div
                    key={p.id}
                    className="p-3 rounded-2xl bg-[#FAF8F5] border border-gray-100 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-[#143626] line-clamp-1">{p.name}</h4>
                      <span className="text-[10px] text-gray-400 font-mono">
                        Pack: {minVariant.weight} • SKU: {minVariant.sku}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                      {minVariant.stock} left
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <Link
              href="/admin/costing"
              className="w-full bg-[#143626] hover:bg-[#2D6A4F] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-xs"
            >
              <span>View Profit & Costing Engine</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
