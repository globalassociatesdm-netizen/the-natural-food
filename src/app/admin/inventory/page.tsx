"use client";

import React, { useState } from "react";
import { Layers, AlertTriangle, Plus, Minus, Search, Check, RefreshCw } from "lucide-react";
import { initialProducts } from "@/data/mockData";
import { Product } from "@/types";
import { useNotification } from "@/context/NotificationContext";

export default function AdminInventoryPage() {
  const { showToast } = useNotification();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState("");

  const updateVariantStock = (prodId: string, variantId: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === prodId) {
          return {
            ...p,
            variants: p.variants.map((v) => {
              if (v.id === variantId) {
                const nextStock = Math.max(0, v.stock + delta);
                return { ...v, stock: nextStock };
              }
              return v;
            }),
          };
        }
        return p;
      })
    );
    showToast({
      type: "success",
      title: "Stock Updated",
      message: "Warehouse inventory balance updated.",
    });
  };

  const filteredProducts = products.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
            Inventory & Stock Health
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Monitor SKU levels, replenish stock, and prevent stockouts across packaging variants.
          </p>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name or SKU..."
            className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <span className="text-xs text-gray-500 hidden sm:inline">
          Low Stock Warning Threshold: <strong>&lt; 50 units</strong>
        </span>
      </div>

      {/* Inventory Variants Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-gray-600 uppercase font-bold text-[10px] border-b border-gray-100">
              <tr>
                <th className="p-4">Product Name</th>
                <th className="p-4">SKU Code</th>
                <th className="p-4">Pack Weight</th>
                <th className="p-4 text-right">Selling Price</th>
                <th className="p-4 text-center">Stock Level</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-right">Quick Stock Adjustment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredProducts.flatMap((p) =>
                p.variants.map((v) => (
                  <tr key={v.id} className="hover:bg-[#FAF8F5]/80 transition">
                    <td className="p-4 font-bold text-gray-900">{p.name}</td>
                    <td className="p-4 font-mono text-gray-500">{v.sku}</td>
                    <td className="p-4 font-semibold text-[#143626]">{v.weight}</td>
                    <td className="p-4 text-right font-mono font-bold">₹{v.price}</td>
                    <td className="p-4 text-center font-mono font-bold text-sm">
                      {v.stock}
                    </td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          v.stock <= 0
                            ? "bg-red-100 text-red-800"
                            : v.stock < 50
                            ? "bg-amber-100 text-amber-800"
                            : "bg-[#D8F3DC] text-[#2D6A4F]"
                        }`}
                      >
                        {v.stock <= 0 ? "Out of Stock" : v.stock < 50 ? "Low Stock" : "Healthy"}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                        <button
                          onClick={() => updateVariantStock(p.id, v.id, -10)}
                          className="px-2 py-1 rounded-lg hover:bg-gray-200 text-xs font-bold transition"
                          title="Reduce 10"
                        >
                          -10
                        </button>
                        <button
                          onClick={() => updateVariantStock(p.id, v.id, 10)}
                          className="px-2 py-1 rounded-lg hover:bg-[#143626] hover:text-white text-xs font-bold transition"
                          title="Add 10"
                        >
                          +10
                        </button>
                        <button
                          onClick={() => updateVariantStock(p.id, v.id, 50)}
                          className="px-2 py-1 rounded-lg bg-[#2D6A4F] text-white text-xs font-bold transition hover:bg-[#1B4332]"
                          title="Restock Batch (+50)"
                        >
                          +50
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
