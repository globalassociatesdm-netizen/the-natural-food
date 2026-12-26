"use client";

import React, { useState } from "react";
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Percent,
  ShieldCheck,
  Package,
  Layers,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { initialProducts, initialOrders } from "@/data/mockData";
import { Product } from "@/types";

export default function AdminCostingPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [gatewayFeeRate, setGatewayFeeRate] = useState<number>(2.0); // 2% standard
  const [inboundFreightBuffer, setInboundFreightBuffer] = useState<number>(15); // ₹15/kg
  const [packagingStandardCost, setPackagingStandardCost] = useState<number>(35); // ₹35 per pouch/jar

  // Calculate product-level profit margins
  const productProfitability = products.map((prod) => {
    const defaultVar = prod.variants[prod.defaultVariantIndex || 0];
    const sellingPrice = defaultVar.price;
    const purchaseCost = prod.costing.purchaseCost;
    const packaging = prod.costing.packagingCost;
    const inbound = prod.costing.inboundFreight;
    const labour = prod.costing.packingLabour;
    const totalUnitCost = purchaseCost + packaging + inbound + labour;
    const gatewayFee = (sellingPrice * gatewayFeeRate) / 100;
    const estimatedProfit = sellingPrice - totalUnitCost - gatewayFee;
    const marginPercent = Math.round((estimatedProfit / sellingPrice) * 10000) / 100;

    return {
      id: prod.id,
      name: prod.name,
      category: prod.category,
      weight: defaultVar.weight,
      sellingPrice,
      purchaseCost,
      packaging,
      inbound,
      labour,
      totalUnitCost,
      gatewayFee,
      estimatedProfit: Math.round(estimatedProfit * 100) / 100,
      marginPercent,
    };
  });

  // Store-wide Averages
  const avgMargin = Math.round(
    productProfitability.reduce((sum, p) => sum + p.marginPercent, 0) /
      productProfitability.length
  );
  const totalCataloguePurchaseValue = productProfitability.reduce(
    (sum, p) => sum + p.purchaseCost * 50,
    0
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 bg-[#143626]/10 text-[#2D6A4F] px-3.5 py-1 rounded-full text-xs font-bold mb-2">
          <Calculator className="w-3.5 h-3.5 text-[#C59B27]" />
          <span>Section 12: Costing & Gross Margin Analysis</span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
          Product Costing & Profitability Engine
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Audit procurement costs, packaging overheads, payment gateway fees, and contribution margins per product SKU.
        </p>
      </div>

      {/* Global Config Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">
              Storewide Average Margin
            </span>
            <span className="font-mono text-3xl font-extrabold text-[#2D6A4F]">
              {avgMargin}%
            </span>
          </div>
          <span className="text-[11px] text-gray-400 mt-2">
            Net of purchase, packaging, labor & gateway fees
          </span>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">
              Gateway Fee Benchmark
            </span>
            <div className="flex items-center gap-2 mt-1">
              <input
                type="number"
                step="0.1"
                value={gatewayFeeRate}
                onChange={(e) => setGatewayFeeRate(Number(e.target.value))}
                className="w-20 bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-1.5 text-sm font-mono font-bold text-[#143626]"
              />
              <span className="text-xs font-bold text-gray-600">% Razorpay</span>
            </div>
          </div>
          <span className="text-[11px] text-gray-400 mt-2">
            Applied to gross online credit card & UPI charges
          </span>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">
              Packaging Standard
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-mono font-bold text-gray-500">₹</span>
              <input
                type="number"
                value={packagingStandardCost}
                onChange={(e) => setPackagingStandardCost(Number(e.target.value))}
                className="w-20 bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-1.5 text-sm font-mono font-bold text-[#143626]"
              />
              <span className="text-xs font-bold text-gray-600">/ unit</span>
            </div>
          </div>
          <span className="text-[11px] text-gray-400 mt-2">
            Hermetic pouch, nitrogen flush & label stickers
          </span>
        </div>
      </div>

      {/* Product-Wise Costing Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="font-serif font-bold text-lg text-[#143626]">
              Product-Wise Profitability Audit
            </h2>
            <p className="text-xs text-gray-500">
              Computed against default selling price pack variants
            </p>
          </div>
          <span className="text-xs font-mono text-gray-400">
            {productProfitability.length} active catalogue lines
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-gray-600 uppercase font-bold text-[10px] border-b border-gray-100">
              <tr>
                <th className="p-4">Product Name</th>
                <th className="p-4">Pack</th>
                <th className="p-4 text-right">Selling (₹)</th>
                <th className="p-4 text-right">Purchase (₹)</th>
                <th className="p-4 text-right">Packaging (₹)</th>
                <th className="p-4 text-right">Inbound / Lab (₹)</th>
                <th className="p-4 text-right">Total Cost (₹)</th>
                <th className="p-4 text-right">Gross Profit (₹)</th>
                <th className="p-4 text-right">Margin %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {productProfitability.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAF8F5]/80 transition">
                  <td className="p-4">
                    <span className="font-bold text-gray-900 block">{item.name}</span>
                    <span className="text-[10px] text-gray-400">{item.category}</span>
                  </td>
                  <td className="p-4 font-mono font-medium">{item.weight}</td>
                  <td className="p-4 text-right font-mono font-bold text-[#143626]">
                    ₹{item.sellingPrice}
                  </td>
                  <td className="p-4 text-right font-mono text-gray-600">
                    ₹{item.purchaseCost}
                  </td>
                  <td className="p-4 text-right font-mono text-gray-600">
                    ₹{item.packaging}
                  </td>
                  <td className="p-4 text-right font-mono text-gray-600">
                    ₹{item.inbound + item.labour}
                  </td>
                  <td className="p-4 text-right font-mono font-semibold text-gray-800">
                    ₹{item.totalUnitCost}
                  </td>
                  <td className="p-4 text-right font-mono font-bold text-[#2D6A4F]">
                    ₹{item.estimatedProfit}
                  </td>
                  <td className="p-4 text-right font-mono font-extrabold">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] ${
                        item.marginPercent >= 20
                          ? "bg-[#D8F3DC] text-[#2D6A4F]"
                          : item.marginPercent >= 10
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.marginPercent}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
