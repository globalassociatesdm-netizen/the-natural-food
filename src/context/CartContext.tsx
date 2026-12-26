"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { CartItem, Product, ProductVariant, Coupon } from "@/types";
import { initialCoupons } from "@/data/mockData";
import {
  calculatePackageWeightGrams,
  calculateWeightBasedShippingFee,
  formatPackageWeight,
} from "@/lib/shipping";
import { useNotification } from "./NotificationContext";

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  totalWeightGrams: number;
  formattedWeight: string;
  shippingFee: number;
  gstTax: {
    cgst: number;
    sgst: number;
    igst: number;
    ratePercent: number;
  };
  totalAmount: number;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const { showToast } = useNotification();

  // Load from local storage
  useEffect(() => {
    try {
      const savedItems = localStorage.getItem("tnf_cart");
      if (savedItems) {
        setItems(JSON.parse(savedItems));
      }
      const savedCoupon = localStorage.getItem("tnf_coupon");
      if (savedCoupon) {
        const parsedCoupon: Coupon = JSON.parse(savedCoupon);
        const stillActive = initialCoupons.some(
          (c) => c.code === parsedCoupon?.code && c.isActive
        );
        if (stillActive) {
          setAppliedCoupon(parsedCoupon);
        } else {
          localStorage.removeItem("tnf_coupon");
        }
      }
    } catch {
      // Local storage handled
    }
    setIsInitialized(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("tnf_cart", JSON.stringify(items));
    }
  }, [items, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      if (appliedCoupon) {
        localStorage.setItem("tnf_coupon", JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem("tnf_coupon");
      }
    }
  }, [appliedCoupon, isInitialized]);

  const addToCart = (product: Product, variant: ProductVariant, quantity: number = 1) => {
    const itemId = `${product.id}_${variant.id}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > variant.stock) {
          showToast({
            type: "error",
            title: "Stock limit reached",
            message: `Only ${variant.stock} units available for ${product.name} (${variant.weight}).`,
          });
          return prev;
        }
        showToast({
          type: "success",
          title: "Cart Updated",
          message: `${product.name} (${variant.weight}) quantity increased to ${newQty}.`,
        });
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: newQty } : item
        );
      } else {
        if (quantity > variant.stock) {
          showToast({
            type: "error",
            title: "Insufficient stock",
            message: `Only ${variant.stock} units available in inventory.`,
          });
          return prev;
        }
        showToast({
          type: "success",
          title: "Added to Cart!",
          message: `${product.name} (${variant.weight}) added to your basket.`,
        });
        return [...prev, { id: itemId, product, variant, quantity }];
      }
    });

    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    showToast({
      type: "info",
      title: "Item Removed",
      message: "The product was removed from your cart.",
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          if (quantity > item.variant.stock) {
            showToast({
              type: "error",
              title: "Stock limit reached",
              message: `Maximum available stock is ${item.variant.stock} units.`,
            });
            return item;
          }
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  // Calculations
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);

  // Coupon evaluation
  let discountAmount = 0;
  if (appliedCoupon && appliedCoupon.isActive && subtotal >= appliedCoupon.minOrderValue) {
    if (appliedCoupon.discountType === "percentage") {
      discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
      if (appliedCoupon.maxDiscount && discountAmount > appliedCoupon.maxDiscount) {
        discountAmount = appliedCoupon.maxDiscount;
      }
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  // Weight-based Delivery Charge (Up to 1 kg: ₹100; +₹50 per extra 500g)
  const totalWeightGrams = calculatePackageWeightGrams(items);
  const formattedWeight = formatPackageWeight(totalWeightGrams);
  const shippingFee = calculateWeightBasedShippingFee(totalWeightGrams);

  // GST calculation (5% standard on dry fruits & edible nuts in India)
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  // Using inclusive tax extraction for accurate invoice reporting
  const gstRate = 5;
  const totalTax = Math.round((taxableAmount * gstRate) / (100 + gstRate) * 100) / 100;
  const cgst = Math.round((totalTax / 2) * 100) / 100;
  const sgst = cgst;

  const totalAmount = Math.max(0, subtotal - discountAmount + shippingFee);

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    const hasActiveCoupons = initialCoupons.some((c) => c.isActive);
    if (!hasActiveCoupons) {
      showToast({
        type: "info",
        title: "No Active Discounts",
        message: "No promotional discounts are currently applicable on products.",
      });
      return false;
    }

    const found = initialCoupons.find((c) => c.code === cleanCode && c.isActive);

    if (!found) {
      showToast({
        type: "error",
        title: "Invalid Coupon",
        message: "Coupon code does not exist or has expired.",
      });
      return false;
    }

    if (subtotal < found.minOrderValue) {
      showToast({
        type: "error",
        title: "Minimum Cart Value Required",
        message: `Add ₹${found.minOrderValue - subtotal} more to your basket to activate coupon ${found.code}.`,
      });
      return false;
    }

    setAppliedCoupon(found);
    showToast({
      type: "success",
      title: "Coupon Applied!",
      message: `${found.description} has been successfully applied to your total.`,
    });
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast({
      type: "info",
      title: "Coupon Removed",
      message: "The coupon discount has been removed.",
    });
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        discountAmount,
        totalWeightGrams,
        formattedWeight,
        shippingFee,
        gstTax: {
          cgst,
          sgst,
          igst: 0,
          ratePercent: gstRate,
        },
        totalAmount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
