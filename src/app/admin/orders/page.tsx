"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Eye,
  Truck,
  CheckCircle2,
  AlertCircle,
  FileText,
  Printer,
  X,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { initialOrders } from "@/data/mockData";
import { Order, OrderStatus } from "@/types";
import { useNotification } from "@/context/NotificationContext";

export default function AdminOrdersPage() {
  const { showToast } = useNotification();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Status update modal state
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [newStatus, setNewStatus] = useState<OrderStatus>("processing");
  const [courierName, setCourierName] = useState("Delhivery Surface");
  const [awbNumber, setAwbNumber] = useState("");
  const [statusNote, setStatusNote] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tnf_orders");
      if (saved) setOrders(JSON.parse(saved));
    } catch {
      // LocalStorage handled
    }
  }, []);

  const saveOrders = (updated: Order[]) => {
    setOrders(updated);
    try {
      localStorage.setItem("tnf_orders", JSON.stringify(updated));
    } catch {
      // LocalStorage handled
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== "all" && o.orderStatus !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        o.orderNumber.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.phone.toLowerCase().includes(q) ||
        (o.shipment.awb && o.shipment.awb.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  const handleUpdateStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    const timelineEvent = {
      status: newStatus,
      timestamp: new Date().toISOString(),
      title: `Status updated to ${newStatus.replace("_", " ").toUpperCase()}`,
      description: statusNote || `Admin updated order status to ${newStatus}. Courier: ${courierName}`,
      updatedBy: "Admin Operations Desk",
    };

    const updatedOrder: Order = {
      ...selectedOrder,
      orderStatus: newStatus,
      updatedAt: new Date().toISOString(),
      shipment: {
        ...selectedOrder.shipment,
        courierName: courierName || selectedOrder.shipment.courierName,
        awb: awbNumber || selectedOrder.shipment.awb,
      },
      statusTimeline: [timelineEvent, ...selectedOrder.statusTimeline],
    };

    const updatedList = orders.map((o) => (o.id === selectedOrder.id ? updatedOrder : o));
    saveOrders(updatedList);
    setSelectedOrder(updatedOrder);
    setIsUpdatingStatus(false);
    setStatusNote("");

    showToast({
      type: "success",
      title: "Order Status Updated",
      message: `Order #${selectedOrder.orderNumber} is now ${newStatus}.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
            Order Management & Fulfillment
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Process orders, assign courier AWB tracking, inspect invoices, and manage transitions.
          </p>
        </div>

        <span className="bg-white border border-gray-200 px-4 py-2 rounded-2xl text-xs font-semibold text-gray-700 shadow-xs">
          Total Orders: <strong>{orders.length}</strong>
        </span>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order #, customer, phone, AWB..."
            className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto text-xs">
          <span className="text-gray-500 font-semibold">Filter Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#143626] focus:outline-none"
          >
            <option value="all">All Orders</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing / Packing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-gray-600 uppercase font-bold text-[10px] border-b border-gray-100">
              <tr>
                <th className="p-4">Order ID & Date</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Destination</th>
                <th className="p-4">Fulfillment Status</th>
                <th className="p-4">Payment</th>
                <th className="p-4 text-right">Amount</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400">
                    No orders matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FAF8F5]/80 transition">
                    <td className="p-4">
                      <span className="font-mono font-bold text-sm text-[#143626] block">
                        {ord.orderNumber}
                      </span>
                      <span className="text-[11px] text-gray-400 font-mono">
                        {new Date(ord.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-gray-900 block">{ord.customer.name}</span>
                      <span className="text-[11px] text-gray-500 font-mono">{ord.customer.phone}</span>
                    </td>
                    <td className="p-4">
                      <span>{ord.shippingAddress.city}, {ord.shippingAddress.state}</span>
                      <span className="text-[10px] text-gray-400 block font-mono">
                        PIN: {ord.shippingAddress.pincode}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-block ${
                          ord.orderStatus === "shipped"
                            ? "bg-[#D8F3DC] text-[#2D6A4F]"
                            : ord.orderStatus === "processing"
                            ? "bg-amber-100 text-amber-800"
                            : ord.orderStatus === "delivered"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {ord.orderStatus.replace("_", " ")}
                      </span>
                      {ord.shipment.awb && (
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5">
                          AWB: {ord.shipment.awb}
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className="font-bold uppercase text-[11px] block">
                        {ord.paymentMethod}
                      </span>
                      <span
                        className={`text-[10px] font-semibold ${
                          ord.paymentStatus === "paid" ? "text-[#2D6A4F]" : "text-amber-600"
                        }`}
                      >
                        {ord.paymentStatus.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-sm text-[#143626]">
                      ₹{ord.totalAmount}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-3 py-1.5 rounded-xl text-xs font-semibold transition"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details & Status Update Inspector Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 my-8">
            <div className="flex justify-between items-start pb-4 border-b border-gray-100 mb-4">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase font-mono">
                  Order Inspector
                </span>
                <h3 className="font-serif font-bold text-xl text-[#143626]">
                  {selectedOrder.orderNumber}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Actions Bar */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <button
                onClick={() => {
                  setNewStatus(selectedOrder.orderStatus);
                  setCourierName(selectedOrder.shipment.courierName || "Delhivery Surface");
                  setAwbNumber(selectedOrder.shipment.awb || "");
                  setIsUpdatingStatus(true);
                }}
                className="bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs flex items-center gap-1.5"
              >
                <Truck className="w-3.5 h-3.5 text-[#E6BE58]" />
                <span>Update Status & AWB</span>
              </button>

              <Link
                href={`/order-confirmation/${selectedOrder.orderNumber}`}
                target="_blank"
                className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#2D6A4F]" />
                <span>View Full Tax Invoice</span>
              </Link>
            </div>

            {/* Status Update Form Modal Inside */}
            {isUpdatingStatus && (
              <form onSubmit={handleUpdateStatusSubmit} className="mb-6 p-4 rounded-2xl bg-[#FAF8F5] border border-[#2D6A4F]/30 space-y-3 text-xs">
                <h4 className="font-bold text-sm text-[#143626]">Update Order Lifecycle State</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold block mb-1">Order Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-semibold text-[#143626]"
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing / Packing</option>
                      <option value="shipped">Shipped (In Transit)</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Carrier Name</label>
                    <input
                      type="text"
                      value={courierName}
                      onChange={(e) => setCourierName(e.target.value)}
                      placeholder="e.g. BlueDart Air or Delhivery"
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold block mb-1">AWB Number</label>
                  <input
                    type="text"
                    value={awbNumber}
                    onChange={(e) => setAwbNumber(e.target.value)}
                    placeholder="Enter Air Waybill Number"
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-mono"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Audit Note (Optional)</label>
                  <input
                    type="text"
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    placeholder="e.g. Package inspected and dispatched from Coimbatore airport counter"
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2"
                  />
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    className="bg-[#143626] text-white px-4 py-2 rounded-xl font-bold"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsUpdatingStatus(false)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-xl"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Customer & Items Details */}
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <span className="font-bold text-gray-700 block mb-1">Customer Info:</span>
                  <p className="font-bold text-gray-900">{selectedOrder.customer.name}</p>
                  <p className="text-gray-500">{selectedOrder.customer.email}</p>
                  <p className="font-mono text-gray-500">{selectedOrder.customer.phone}</p>
                </div>
                <div>
                  <span className="font-bold text-gray-700 block mb-1">Shipping Destination:</span>
                  <p className="text-gray-600">
                    {selectedOrder.shippingAddress.streetAddress}, {selectedOrder.shippingAddress.city},{" "}
                    {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pincode}
                  </p>
                </div>
              </div>

              {/* Items List */}
              <div>
                <span className="font-bold text-gray-700 block mb-2">Order Items ({selectedOrder.items.length}):</span>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {selectedOrder.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2.5 rounded-xl bg-[#FAF8F5] border border-gray-100">
                      <div>
                        <span className="font-semibold text-gray-900 block">{it.name}</span>
                        <span className="text-[10px] text-gray-500 font-mono">
                          Pack: {it.weight} • Qty: {it.quantity}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-gray-900">₹{it.total}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Profit & Costing Snapshot */}
              {selectedOrder.costAnalysis && (
                <div className="p-4 bg-[#D8F3DC]/50 rounded-2xl border border-[#52B788]/40 space-y-1.5">
                  <span className="font-bold text-[#143626] block text-[11px] uppercase tracking-wider">
                    Internal Profitability Snapshot:
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-[11px] text-gray-700 font-mono">
                    <div>
                      <span>Merchandise Cost:</span>
                      <strong className="block">₹{selectedOrder.costAnalysis.totalProductCost}</strong>
                    </div>
                    <div>
                      <span>Gross Profit:</span>
                      <strong className="block text-[#2D6A4F]">₹{selectedOrder.costAnalysis.grossProfit}</strong>
                    </div>
                    <div>
                      <span>Gross Margin:</span>
                      <strong className="block text-[#2D6A4F]">{selectedOrder.costAnalysis.grossMarginPercent}%</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
