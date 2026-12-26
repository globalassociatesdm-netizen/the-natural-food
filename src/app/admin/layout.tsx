"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Layers,
  Calculator,
  Users,
  Tag,
  Truck,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Menu,
  X,
  Bell,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { adminUser, adminLogout, isAuthLoading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    if (pathname !== "/admin/login" && !isAuthLoading && !adminUser) {
      router.replace("/admin/login");
    }
  }, [pathname, isAuthLoading, adminUser, router]);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }) + " IST"
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Exclude /admin/login from the sidebar wrapper
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const navLinks = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/orders", label: "Orders & Shipments", icon: ShoppingBag },
    { href: "/admin/products", label: "Product Catalogue", icon: Package },
    { href: "/admin/inventory", label: "Inventory & Alerts", icon: Layers },
    { href: "/admin/costing", label: "Costing & Margins", icon: Calculator },
    { href: "/admin/customers", label: "Customers", icon: Users },
    { href: "/admin/coupons", label: "Discount Coupons", icon: Tag },
    { href: "/admin/shipping", label: "Shipping Engine", icon: Truck },
    { href: "/admin/invoices", label: "Tax Invoices", icon: FileText },
    { href: "/admin/settings", label: "Store Settings", icon: Settings },
  ];

  const handleSignOut = async () => {
    await adminLogout();
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#F4EFEA] flex flex-col md:flex-row text-[#171C19]">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-64 bg-[#0B2318] text-white flex-col justify-between p-5 border-r border-[#D4AF37]/20 flex-shrink-0">
        <div>
          {/* Logo */}
          <div className="pb-6 border-b border-[#2D6A4F]/40 mb-6">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-[#FAF8F5] px-3 py-2 shadow-xs border border-[#D4AF37]/30"
            >
              <img
                src="/images/logo.webp"
                alt="The Natural Food"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <div className="mt-3 flex items-center gap-2">
              <span className="bg-[#2D6A4F] text-[#E6BE58] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {adminUser?.role?.replace("_", " ") || "SUPER ADMIN"}
              </span>
              <span className="text-[10px] text-gray-400">Coimbatore Hub</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 text-xs font-semibold">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${
                    isActive
                      ? "bg-[#2D6A4F] text-white shadow-md font-bold"
                      : "text-gray-300 hover:bg-[#143626] hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-[#E6BE58]" : "text-gray-400"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-[#2D6A4F]/40 space-y-2 text-xs">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-gray-300 hover:bg-[#143626] hover:text-white transition"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-[#52B788]" />
              <span>View Live Store</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
          </Link>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-red-400 hover:bg-red-950/40 hover:text-red-300 transition text-left cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 sm:px-8 py-3.5 flex justify-between items-center shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 text-gray-700 hover:bg-gray-100 rounded-lg"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-serif font-bold text-[#143626] hidden sm:inline">
              The Natural Food Operations Control
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="font-mono text-gray-500 bg-[#FAF8F5] px-3 py-1 rounded-full border border-gray-200 text-[11px] hidden sm:inline">
              {currentTime || "12:30:00 IST"}
            </span>

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#143626] text-[#E6BE58] flex items-center justify-center font-bold text-xs">
                A
              </div>
              <span className="font-semibold text-gray-800 hidden md:inline">
                {adminUser?.email || "admin@thenaturalfood.in"}
              </span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[1000] md:hidden">
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="absolute inset-y-0 left-0 w-4/5 max-w-xs bg-[#0B2318] text-white p-6 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#2D6A4F]/40 mb-6">
                <span className="font-serif font-bold text-sm text-[#E6BE58]">
                  The Natural Food Admin
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1.5 text-xs font-semibold">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-300 hover:bg-[#143626]"
                  >
                    <item.icon className="w-4 h-4 text-gray-400" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-2 py-2 text-xs text-red-400"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
