"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { AdminUser, Address } from "@/types";
import { useNotification } from "./NotificationContext";

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

interface AuthContextType {
  customer: CustomerUser | null;
  adminUser: AdminUser | null;
  isAuthLoading: boolean;
  customerLogin: (
    email: string,
    name?: string,
    phone?: string,
    password?: string
  ) => Promise<boolean>;
  customerRegister: (
    name: string,
    email: string,
    phone: string,
    password: string
  ) => Promise<boolean>;
  customerLogout: () => Promise<void>;
  adminLogin: (
    role?: AdminUser["role"],
    email?: string,
    password?: string
  ) => Promise<boolean>;
  adminLogout: () => Promise<void>;
  updateCustomerProfile: (data: Partial<CustomerUser>) => void;
  addCustomerAddress: (address: Omit<Address, "id">) => Promise<void>;
  deleteCustomerAddress: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<CustomerUser | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const { showToast } = useNotification();

  // Hydrate authenticated session from server HTTP-only cookie
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !data?.user) return;

        if (data.user.role === "customer") {
          setCustomer({
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            phone: data.user.phone || "+91 93800 48373",
            addresses: Array.isArray(data.addresses) ? data.addresses : [],
          });
        } else {
          setAdminUser({
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
            lastLogin: new Date().toISOString(),
          });
        }
      } catch {
        // Unauthenticated fallback
      } finally {
        if (active) setIsAuthLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const customerLogin = async (
    email: string,
    name: string = "Valued Customer",
    phone: string = "+91 93800 48373",
    password: string = ""
  ): Promise<boolean> => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          phone,
          password,
          portal: "customer",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.user) {
        showToast({
          type: "error",
          title: "Sign In Failed",
          message: data?.error || "Invalid email or password.",
        });
        return false;
      }

      const meRes = await fetch("/api/auth/me", { cache: "no-store" }).catch(() => null);
      const meData = meRes && meRes.ok ? await meRes.json() : null;

      const user: CustomerUser = {
        id: data.user.id,
        name: data.user.name || name,
        email: data.user.email,
        phone: data.user.phone || phone,
        addresses: Array.isArray(meData?.addresses) ? meData.addresses : [],
      };
      setCustomer(user);
      showToast({
        type: "success",
        title: "Welcome to The Natural Food!",
        message: `Signed in as ${user.name}.`,
      });
      return true;
    } catch {
      showToast({
        type: "error",
        title: "Sign In Error",
        message: "Unable to reach authentication server.",
      });
      return false;
    }
  };

  const customerRegister = async (
    name: string,
    email: string,
    phone: string,
    password: string
  ): Promise<boolean> => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password }),
      });
      const data = await res.json();
      if (!res.ok || !data?.user) {
        showToast({
          type: "error",
          title: "Registration Failed",
          message: data?.error || "Could not create your account.",
        });
        return false;
      }

      setCustomer({
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        phone: data.user.phone || phone,
        addresses: [],
      });
      showToast({
        type: "success",
        title: "Account Created!",
        message: `Welcome, ${data.user.name}. Your account is now active.`,
      });
      return true;
    } catch {
      showToast({
        type: "error",
        title: "Registration Error",
        message: "Unable to reach registration server.",
      });
      return false;
    }
  };

  const customerLogout = async (): Promise<void> => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setCustomer(null);
    showToast({
      type: "info",
      title: "Signed Out",
      message: "You have securely signed out of your customer account.",
    });
  };

  const adminLogin = async (
    role: AdminUser["role"] = "super_admin",
    email: string = "admin@thenaturalfood.in",
    password: string = ""
  ): Promise<boolean> => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          role,
          portal: "admin",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.user) {
        showToast({
          type: "error",
          title: "Admin Sign In Failed",
          message: data?.error || "Invalid administrator credentials.",
        });
        return false;
      }

      setAdminUser({
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        lastLogin: new Date().toISOString(),
      });
      showToast({
        type: "success",
        title: "Admin Portal Access Granted",
        message: `Authenticated as ${String(data.user.role).replace("_", " ").toUpperCase()}.`,
      });
      return true;
    } catch {
      showToast({
        type: "error",
        title: "Admin Auth Error",
        message: "Unable to verify administrator credentials.",
      });
      return false;
    }
  };

  const adminLogout = async (): Promise<void> => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setAdminUser(null);
    showToast({
      type: "info",
      title: "Admin Logged Out",
      message: "Administrative session ended securely.",
    });
  };

  const updateCustomerProfile = (data: Partial<CustomerUser>) => {
    setCustomer((prev) => (prev ? { ...prev, ...data } : null));
    showToast({
      type: "success",
      title: "Profile Updated",
      message: "Your account details were saved successfully.",
    });
  };

  const addCustomerAddress = async (address: Omit<Address, "id">): Promise<void> => {
    try {
      const res = await fetch("/api/account/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(address),
      });
      const data = await res.json();
      if (!res.ok || !data?.address) {
        showToast({
          type: "error",
          title: "Failed to Save Address",
          message: data?.error || "Please check your address fields.",
        });
        return;
      }

      setCustomer((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          addresses: [...prev.addresses, data.address],
        };
      });
      showToast({
        type: "success",
        title: "Address Saved",
        message: "New delivery address has been added to your profile.",
      });
    } catch {
      showToast({
        type: "error",
        title: "Address Error",
        message: "Unable to save delivery address.",
      });
    }
  };

  const deleteCustomerAddress = async (id: string): Promise<void> => {
    await fetch(`/api/account/addresses/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }).catch(() => {});
    setCustomer((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        addresses: prev.addresses.filter((a) => a.id !== id),
      };
    });
    showToast({
      type: "info",
      title: "Address Removed",
      message: "The delivery address was deleted.",
    });
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        adminUser,
        isAuthLoading,
        customerLogin,
        customerRegister,
        customerLogout,
        adminLogin,
        adminLogout,
        updateCustomerProfile,
        addCustomerAddress,
        deleteCustomerAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
