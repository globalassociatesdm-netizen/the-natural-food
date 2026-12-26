"use client";

import React, { useState } from "react";
import { Users, Search, Mail, Phone, MapPin, ShoppingBag } from "lucide-react";
import { initialOrders } from "@/data/mockData";

export default function AdminCustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Aggregate customers from orders
  const customers = [
    {
      id: "c-1",
      name: "Rathika Balasubramanaiyan",
      email: "rathika.bala@example.com",
      phone: "+91 94432 11098",
      city: "Coimbatore",
      state: "Tamil Nadu",
      totalOrders: 3,
      lifetimeValue: 4850,
      lastOrderDate: "2026-10-15",
    },
    {
      id: "c-2",
      name: "Logesh T",
      email: "logesh.t@example.com",
      phone: "+91 98840 92314",
      city: "Chennai",
      state: "Tamil Nadu",
      totalOrders: 2,
      lifetimeValue: 3400,
      lastOrderDate: "2026-10-16",
    },
    {
      id: "c-3",
      name: "Vignesh Kumar",
      email: "vignesh.k@example.com",
      phone: "+91 93800 48373",
      city: "Coimbatore",
      state: "Tamil Nadu",
      totalOrders: 5,
      lifetimeValue: 12400,
      lastOrderDate: "2026-10-10",
    },
    {
      id: "c-4",
      name: "Anand Sivakumar",
      email: "anand.s@example.com",
      phone: "+91 98401 22910",
      city: "Bengaluru",
      state: "Karnataka",
      totalOrders: 1,
      lifetimeValue: 1850,
      lastOrderDate: "2026-10-08",
    },
  ];

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
            Customer Directory
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Profiles, lifetime value, and order history across registered patrons.
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by customer name, email, or city..."
            className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <span className="text-xs text-gray-500 hidden sm:inline">
          Showing <strong>{filteredCustomers.length}</strong> patrons
        </span>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-gray-600 uppercase font-bold text-[10px] border-b border-gray-100">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Contact</th>
                <th className="p-4">City / Region</th>
                <th className="p-4 text-center">Orders</th>
                <th className="p-4 text-right">Lifetime Value</th>
                <th className="p-4 text-right">Last Purchase</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredCustomers.map((cust) => (
                <tr key={cust.id} className="hover:bg-[#FAF8F5]/80 transition">
                  <td className="p-4 font-bold text-gray-900">{cust.name}</td>
                  <td className="p-4 font-mono text-gray-500">
                    <div>{cust.email}</div>
                    <div>{cust.phone}</div>
                  </td>
                  <td className="p-4">
                    <span>{cust.city}, {cust.state}</span>
                  </td>
                  <td className="p-4 text-center font-bold font-mono">
                    {cust.totalOrders}
                  </td>
                  <td className="p-4 text-right font-mono font-bold text-sm text-[#143626]">
                    ₹{cust.lifetimeValue.toLocaleString("en-IN")}
                  </td>
                  <td className="p-4 text-right font-mono text-gray-500">
                    {cust.lastOrderDate}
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
