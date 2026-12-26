"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FileText, Printer, Search, Download, ExternalLink } from "lucide-react";
import { initialOrders } from "@/data/mockData";
import { Order } from "@/types";

export default function AdminInvoicesPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tnf_orders");
      if (saved) setOrders(JSON.parse(saved));
    } catch {
      // LocalStorage handled
    }
  }, []);

  const filteredInvoices = orders.filter(
    (o) =>
      o.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
            Tax Invoices & GST Document Registry
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Downloadable GST-compliant bills of supply, tax records, and B2B invoices.
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by invoice #, order # or customer..."
            className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <span className="text-xs text-gray-500 hidden sm:inline">
          Tamil Nadu GST Code: <strong>33</strong>
        </span>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-gray-600 uppercase font-bold text-[10px] border-b border-gray-100">
              <tr>
                <th className="p-4">Invoice Number</th>
                <th className="p-4">Order Reference</th>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Invoice Date</th>
                <th className="p-4 text-right">Taxable Value</th>
                <th className="p-4 text-right">GST (5%)</th>
                <th className="p-4 text-right">Invoice Total</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredInvoices.map((ord) => {
                const taxTotal = ord.gstTax.cgst + ord.gstTax.sgst;
                const taxable = Math.round((ord.totalAmount - taxTotal) * 100) / 100;
                return (
                  <tr key={ord.id} className="hover:bg-[#FAF8F5]/80 transition">
                    <td className="p-4 font-mono font-bold text-[#143626]">
                      {ord.invoiceNumber}
                    </td>
                    <td className="p-4 font-mono text-gray-500">
                      {ord.orderNumber}
                    </td>
                    <td className="p-4 font-bold text-gray-900">
                      {ord.customer.name}
                    </td>
                    <td className="p-4 font-mono text-gray-500">
                      {new Date(ord.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-4 text-right font-mono">
                      ₹{taxable}
                    </td>
                    <td className="p-4 text-right font-mono text-gray-600">
                      ₹{taxTotal}
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-sm text-[#143626]">
                      ₹{ord.totalAmount}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        href={`/order-confirmation/${ord.orderNumber}`}
                        target="_blank"
                        className="inline-flex items-center gap-1.5 bg-[#143626] hover:bg-[#2D6A4F] text-white px-3 py-1.5 rounded-xl font-semibold transition"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Print</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
