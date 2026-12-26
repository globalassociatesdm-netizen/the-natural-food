"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  Link2,
  Star,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { initialCategories } from "@/data/mockData";
import { Product } from "@/types";
import { useNotification } from "@/context/NotificationContext";
import { useProducts } from "@/context/ProductContext";

export default function AdminProductsPage() {
  const { showToast } = useNotification();
  const { products, updateProduct, addProduct, deleteProduct, resetCatalog } = useProducts();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Add/Edit modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form fields
  const [name, setName] = useState("");
  const [categorySlug, setCategorySlug] = useState("nuts");
  const [shortDescription, setShortDescription] = useState("");
  const [price250g, setPrice250g] = useState("280");
  const [mrp250g, setMrp250g] = useState("350");
  const [stock250g, setStock250g] = useState("100");
  const [purchaseCost, setPurchaseCost] = useState("190");

  // Image management state inside modal
  const [images, setImages] = useState<string[]>(["/images/products/almonds_supreme.jpg"]);
  const [customImageUrl, setCustomImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [showLibraryPicker, setShowLibraryPicker] = useState(false);
  const [libraryImages, setLibraryImages] = useState<string[]>([]);
  const [isLoadingLibrary, setIsLoadingLibrary] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadLibraryImages = async () => {
    setIsLoadingLibrary(true);
    try {
      const res = await fetch("/api/admin/upload");
      if (res.ok) {
        const data = await res.json();
        setLibraryImages(Array.isArray(data.images) ? data.images : []);
      }
    } catch {
      // Ignore error
    } finally {
      setIsLoadingLibrary(false);
    }
  };

  useEffect(() => {
    if (showLibraryPicker && libraryImages.length === 0) {
      loadLibraryImages();
    }
  }, [showLibraryPicker, libraryImages.length]);

  const filteredProducts = products.filter((p) => {
    if (categoryFilter !== "all" && p.categorySlug !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const openAddModal = () => {
    setEditingProduct(null);
    setName("");
    setCategorySlug("nuts");
    setShortDescription("");
    setPrice250g("280");
    setMrp250g("350");
    setStock250g("100");
    setPurchaseCost("190");
    setImages(["/images/products/almonds_supreme.jpg"]);
    setCustomImageUrl("");
    setShowLibraryPicker(false);
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setName(prod.name);
    setCategorySlug(prod.categorySlug);
    setShortDescription(prod.shortDescription);
    const v = prod.variants[0];
    setPrice250g(v.price.toString());
    setMrp250g(v.mrp.toString());
    setStock250g(v.stock.toString());
    setPurchaseCost(prod.costing.purchaseCost.toString());
    setImages(
      prod.images && prod.images.length > 0
        ? [...prod.images]
        : ["/images/products/almonds_supreme.jpg"]
    );
    setCustomImageUrl("");
    setShowLibraryPicker(false);
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Upload failed");
        }
        uploadedUrls.push(data.url);
      }

      if (uploadedUrls.length > 0) {
        // Place the newly uploaded image first as primary, keeping any other gallery images
        setImages((prev) => [...uploadedUrls, ...prev.filter((img) => !uploadedUrls.includes(img))]);
        setLibraryImages((prev) => [...uploadedUrls, ...prev]);
        showToast({
          type: "success",
          title: "Image Uploaded",
          message: "Uploaded photo and set as primary product image.",
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Could not upload image.";
      showToast({
        type: "error",
        title: "Upload Failed",
        message: msg,
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddCustomUrl = () => {
    const trimmed = customImageUrl.trim();
    if (!trimmed) return;
    setImages((prev) => [trimmed, ...prev.filter((img) => img !== trimmed)]);
    setCustomImageUrl("");
  };

  const handleSelectLibraryImage = (imgUrl: string) => {
    setImages((prev) => [imgUrl, ...prev.filter((img) => img !== imgUrl)]);
    setShowLibraryPicker(false);
  };

  const handleSetPrimaryImage = (idx: number) => {
    if (idx === 0) return;
    setImages((prev) => {
      const chosen = prev[idx];
      return [chosen, ...prev.filter((_, i) => i !== idx)];
    });
  };

  const handleRemoveImage = (idx: number) => {
    setImages((prev) => {
      if (prev.length <= 1) {
        showToast({
          type: "info",
          title: "Primary Image Required",
          message: "Upload or pick a replacement image first before removing the last image.",
        });
        return prev;
      }
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = initialCategories.find((c) => c.slug === categorySlug);
    const catName = cat?.name || "Nuts";
    const finalImages = images.length > 0 ? images : ["/images/products/almonds_supreme.jpg"];

    if (editingProduct) {
      const priceNum = Number(price250g);
      const mrpNum = Number(mrp250g);
      const discountPct = mrpNum > 0 ? Math.max(0, Math.round(((mrpNum - priceNum) / mrpNum) * 100)) : 0;

      updateProduct({
        ...editingProduct,
        name,
        category: catName,
        categorySlug,
        shortDescription,
        images: finalImages,
        variants: editingProduct.variants.map((v, idx) =>
          idx === 0
            ? {
                ...v,
                price: priceNum,
                mrp: mrpNum,
                discountPercent: discountPct,
                stock: Number(stock250g),
              }
            : v
        ),
        costing: {
          ...editingProduct.costing,
          purchaseCost: Number(purchaseCost),
        },
      });
      showToast({
        type: "success",
        title: "Product Updated",
        message: `${name} and its images have been saved to the catalogue.`,
      });
    } else {
      const newId = "prod-" + Date.now();
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const priceNum = Number(price250g);
      const mrpNum = Number(mrp250g);
      const newProd: Product = {
        id: newId,
        name,
        slug,
        sku: "TNF-" + Math.floor(100 + Math.random() * 900),
        category: catName,
        categorySlug,
        subcategory: cat?.products?.[0]?.name || "Gourmet Selection",
        brand: "The Natural Food",
        shortDescription,
        description: shortDescription,
        images: finalImages,
        variants: [
          {
            id: "v-" + Date.now(),
            weight: "250g",
            sku: "TNF-" + Math.floor(1000 + Math.random() * 9000),
            price: priceNum,
            mrp: mrpNum,
            discountPercent: mrpNum > 0 ? Math.max(0, Math.round(((mrpNum - priceNum) / mrpNum) * 100)) : 0,
            stock: Number(stock250g),
          },
        ],
        defaultVariantIndex: 0,
        ingredients: ["100% Pure Natural Harvest"],
        allergens: "May contain tree nuts or seeds.",
        nutrition: {
          servingSize: "30g",
          calories: 160,
          protein: 5.0,
          carbohydrates: 8.0,
          healthyFats: 14.0,
          dietaryFiber: 3.0,
          sodium: 2,
        },
        origin: "Coimbatore Fulfillment Hub",
        shelfLife: "9 Months",
        storageInstructions: "Store sealed in a cool, dry pantry.",
        costing: {
          purchaseCost: Number(purchaseCost),
          packagingCost: 35,
          inboundFreight: 15,
          packingLabour: 12,
          outboundShippingEstimated: 50,
        },
        rating: 5.0,
        reviewCount: 1,
        reviews: [],
        status: "active",
        dietaryTags: ["Raw", "Gluten-Free", "Vegan"],
      };

      addProduct(newProd);
      showToast({
        type: "success",
        title: "Product Created",
        message: `${name} has been added to the store catalogue.`,
      });
    }

    setIsModalOpen(false);
  };

  const handleDeleteProduct = (id: string, prodName: string) => {
    if (confirm(`Are you sure you want to delete ${prodName}?`)) {
      deleteProduct(id);
      showToast({
        type: "info",
        title: "Product Removed",
        message: `${prodName} deleted from store.`,
      });
    }
  };

  const handleResetCatalog = () => {
    if (confirm("Reset all products and images back to the default catalog?")) {
      resetCatalog();
      showToast({
        type: "info",
        title: "Catalog Reset",
        message: "Restored default product catalogue.",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#143626]">
            Catalogue & Product Management
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Add new dry fruits, change product images, manage pack variants, stock and pricing.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleResetCatalog}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2.5 rounded-2xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
            title="Reset saved changes to defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={openAddModal}
            className="bg-[#143626] hover:bg-[#2D6A4F] text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#E6BE58]" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products by name or SKU..."
            className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto text-xs">
          <span className="text-gray-500 font-semibold">Category:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#143626] focus:outline-none"
          >
            <option value="all">All Categories</option>
            {initialCategories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-gray-600 uppercase font-bold text-[10px] border-b border-gray-100">
              <tr>
                <th className="p-4">Product Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Variants</th>
                <th className="p-4 text-right">Selling Price</th>
                <th className="p-4 text-right">MRP</th>
                <th className="p-4 text-right">Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredProducts.map((p) => {
                const def = p.variants[0];
                return (
                  <tr key={p.id} className="hover:bg-[#FAF8F5]/80 transition">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
                        <img
                          src={p.images[0] || "/images/products/almonds_supreme.jpg"}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-bold text-gray-900 block">{p.name}</span>
                        <span className="text-[10px] text-gray-400 font-mono">
                          SKU: {p.sku} • {p.images.length} image{p.images.length === 1 ? "" : "s"}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="bg-[#FAF8F5] text-[#2D6A4F] px-2.5 py-1 rounded-full font-semibold border border-gray-200">
                        {p.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-gray-700">
                        {p.variants.map((v) => v.weight).join(", ")}
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-sm text-[#143626]">
                      ₹{def.price}
                    </td>
                    <td className="p-4 text-right font-mono text-gray-400 line-through">
                      ₹{def.mrp}
                    </td>
                    <td className="p-4 text-right font-mono font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-lg ${
                          def.stock < 50
                            ? "bg-amber-100 text-amber-800"
                            : "bg-[#D8F3DC] text-[#2D6A4F]"
                        }`}
                      >
                        {def.stock} units
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(p)}
                          className="p-1.5 rounded-lg bg-gray-100 hover:bg-[#143626] hover:text-white transition"
                          title="Edit Product & Images"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          className="p-1.5 rounded-lg bg-gray-100 hover:bg-red-600 hover:text-white transition"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-4">
              <h3 className="font-serif font-bold text-xl text-[#143626]">
                {editingProduct ? "Edit Product Details" : "Add New Harvest Product"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              {/* Product Image Manager */}
              <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-gray-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#143626] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-[#C59B27]" />
                    Product Images
                  </span>
                  <span className="text-[11px] text-gray-500">
                    Click any thumbnail to set as Primary
                  </span>
                </div>

                {/* Primary Preview + Gallery Strip */}
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-white border-2 border-[#143626]/20 shadow-xs flex-shrink-0">
                    <img
                      src={images[0] || "/images/products/almonds_supreme.jpg"}
                      alt="Primary preview"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 left-1 bg-[#143626]/90 text-[#F3C64F] text-[9px] font-bold px-1.5 py-0.5 rounded-md uppercase">
                      Primary
                    </span>
                  </div>

                  <div className="flex-1 w-full space-y-2.5">
                    {/* Upload & Library Action Buttons */}
                    <div className="flex flex-wrap gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={isUploading}
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 bg-[#143626] hover:bg-[#2D6A4F] text-white px-3.5 py-2 rounded-xl font-semibold transition shadow-xs cursor-pointer disabled:opacity-60"
                      >
                        {isUploading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Upload className="w-3.5 h-3.5 text-[#F3C64F]" />
                        )}
                        <span>{isUploading ? "Uploading..." : "Upload Image"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowLibraryPicker((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-50 text-[#143626] border border-gray-200 px-3.5 py-2 rounded-xl font-semibold transition cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5 text-[#2D6A4F]" />
                        <span>{showLibraryPicker ? "Hide Store Library" : "Choose from Library"}</span>
                      </button>
                    </div>

                    {/* Paste Custom URL */}
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={customImageUrl}
                          onChange={(e) => setCustomImageUrl(e.target.value)}
                          placeholder="Or paste image path / URL (e.g. /images/products/...)"
                          className="w-full bg-white border border-gray-200 rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#2D6A4F]"
                        />
                        <Link2 className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      </div>
                      <button
                        type="button"
                        onClick={handleAddCustomUrl}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1.5 rounded-xl font-semibold transition cursor-pointer"
                      >
                        Apply URL
                      </button>
                    </div>

                    {/* Active Gallery Thumbnails */}
                    <div className="flex items-center gap-2 flex-wrap pt-1">
                      {images.map((img, idx) => (
                        <div
                          key={`${img}-${idx}`}
                          className={`relative group w-12 h-12 rounded-xl overflow-hidden border-2 cursor-pointer transition ${
                            idx === 0
                              ? "border-[#143626] ring-2 ring-[#D4AF37]/40"
                              : "border-gray-200 hover:border-[#2D6A4F]"
                          }`}
                          onClick={() => handleSetPrimaryImage(idx)}
                          title={idx === 0 ? "Primary Image" : "Click to make Primary Image"}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" />
                          {idx === 0 && (
                            <span className="absolute top-0.5 left-0.5 bg-[#143626] text-[#F3C64F] p-0.5 rounded-full">
                              <Star className="w-2.5 h-2.5 fill-[#F3C64F]" />
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveImage(idx);
                            }}
                            className="absolute top-0.5 right-0.5 bg-red-600 text-white p-0.5 rounded-full opacity-0 group-hover:opacity-100 transition"
                            title="Remove image"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Collapsible Library Picker */}
                {showLibraryPicker && (
                  <div className="pt-3 border-t border-gray-200">
                    <span className="text-[11px] font-semibold text-gray-600 block mb-2">
                      Select an existing photo from Store Library:
                    </span>
                    {isLoadingLibrary ? (
                      <div className="py-4 text-center text-gray-500 flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Loading store images...</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-5 sm:grid-cols-7 gap-2 max-h-44 overflow-y-auto p-1">
                        {libraryImages.map((imgUrl) => {
                          const isSelected = images[0] === imgUrl;
                          return (
                            <button
                              key={imgUrl}
                              type="button"
                              onClick={() => handleSelectLibraryImage(imgUrl)}
                              title={imgUrl.split("/").pop()}
                              className={`relative aspect-square rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                                isSelected
                                  ? "border-[#143626] ring-2 ring-[#D4AF37]"
                                  : "border-gray-200 hover:border-[#2D6A4F]"
                              }`}
                            >
                              <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="font-semibold block mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kashmiri Organic Walnut Halves"
                  className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1">Category</label>
                  <select
                    value={categorySlug}
                    onChange={(e) => setCategorySlug(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-semibold text-[#143626]"
                  >
                    {initialCategories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold block mb-1">Procurement Cost (₹)</label>
                  <input
                    type="number"
                    required
                    value={purchaseCost}
                    onChange={(e) => setPurchaseCost(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2 font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="e.g. Plump, light-amber walnut halves loaded with brain-healthy Omega-3s."
                  className="w-full bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-2"
                />
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
                <span className="font-bold text-gray-800 block text-xs uppercase">
                  Default Pack Variant (250g)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[11px] text-gray-500 block mb-0.5">Selling Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={price250g}
                      onChange={(e) => setPrice250g(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-gray-500 block mb-0.5">MRP (₹)</label>
                    <input
                      type="number"
                      required
                      value={mrp250g}
                      onChange={(e) => setMrp250g(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-gray-500 block mb-0.5">Units in Stock</label>
                    <input
                      type="number"
                      required
                      value={stock250g}
                      onChange={(e) => setStock250g(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 font-mono font-bold text-[#2D6A4F]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#143626] hover:bg-[#2D6A4F] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition cursor-pointer"
                >
                  {editingProduct ? "Save Changes" : "Create Product"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold text-xs transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
