"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/types";
import { initialProducts } from "@/data/mockData";

const STORAGE_KEY = "tnf_catalog_products_v2";

interface ProductContextType {
  products: Product[];
  updateProduct: (updatedProduct: Product) => void;
  addProduct: (newProduct: Product) => void;
  deleteProduct: (id: string) => void;
  resetCatalog: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isInitialized, setIsInitialized] = useState(false);

  // Hydrate custom edits from localStorage after mount to avoid hydration mismatches
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    }
    setIsInitialized(true);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) {
            setProducts(parsed);
          }
        } catch {
          // Ignore malformed storage event
        }
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const persistProducts = (nextProducts: Product[]) => {
    setProducts(nextProducts);
    if (isInitialized) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProducts));
      } catch {
        // Ignore storage quota errors
      }
    }
  };

  const updateProduct = (updatedProduct: Product) => {
    persistProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const addProduct = (newProduct: Product) => {
    persistProducts([newProduct, ...products]);
  };

  const deleteProduct = (id: string) => {
    persistProducts(products.filter((p) => p.id !== id));
  };

  const resetCatalog = () => {
    setProducts(initialProducts);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        updateProduct,
        addProduct,
        deleteProduct,
        resetCatalog,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
}
