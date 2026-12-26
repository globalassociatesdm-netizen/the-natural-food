export interface ProductVariant {
  id: string;
  weight: string; // e.g. "250g", "500g", "1kg"
  sku: string;
  price: number; // Selling price in INR
  mrp: number; // Original MRP in INR
  discountPercent: number;
  stock: number;
}

export interface ProductCosting {
  purchaseCost: number; // Cost to acquire product per unit
  packagingCost: number; // Box, pouch, nitrogen flush, labelling
  inboundFreight: number; // Transport to warehouse
  packingLabour: number; // Warehouse handling & packaging labor
  outboundShippingEstimated: number; // Courier cost borne by business
}

export interface NutritionalInfo {
  servingSize: string; // e.g., "30g"
  calories: number; // kcal
  protein: number; // g
  carbohydrates: number; // g
  healthyFats: number; // g
  dietaryFiber: number; // g
  sodium: number; // mg
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  avatar?: string;
  source?: "Google" | "Website" | "Verified Buyer";
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  categorySlug: string;
  subcategory: string; // Excel "Product" column (e.g., Apricot, Raisins, Dates, Almonds, Millets)
  subProduct?: string; // Excel "Sub Product" column (e.g., Plain, Dried, Iranian Mazhafati, Mamra Almonds)
  brand: string;
  shortDescription: string;
  description: string;
  images: string[];
  variants: ProductVariant[];
  defaultVariantIndex: number;
  ingredients: string[];
  allergens: string;
  nutrition: NutritionalInfo;
  origin: string;
  shelfLife: string;
  storageInstructions: string;
  costing: ProductCosting;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isOnSale?: boolean;
  status: "active" | "draft" | "out_of_stock";
  dietaryTags: ("Raw" | "Roasted" | "Salted" | "Organic" | "Gluten-Free" | "Sugar-Free" | "Vegan" | "High-Protein")[];
}

export interface CategorySubProduct {
  name: string;
  slug: string;
}

export interface CategoryProductGroup {
  name: string;
  slug: string;
  itemCount?: number;
  subProducts: CategorySubProduct[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
  iconName: string;
  featured: boolean;
  subcategories?: { name: string; slug: string; itemCount?: number }[];
  products?: CategoryProductGroup[];
}

export interface CartItem {
  id: string; // unique item id (productId + variantId)
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  description: string;
  isActive: boolean;
  expiresAt: string;
  usageCount: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  title: string;
  description: string;
  updatedBy?: string;
}

export type OrderStatus =
  | "pending_payment"
  | "confirmed"
  | "processing"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "return_requested"
  | "returned"
  | "refunded";

export interface ShipmentDetails {
  provider: "Shiprocket" | "Manual Express" | "BlueDart" | "Delhivery";
  awb?: string;
  courierName?: string;
  trackingUrl?: string;
  status?: string;
  shippedDate?: string;
  estimatedDeliveryDate?: string;
  deliveredDate?: string;
}

export interface OrderItem {
  productId: string;
  variantId: string;
  name: string;
  weight: string;
  sku: string;
  unitPrice: number;
  unitCost: number;
  mrp: number;
  quantity: number;
  total: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  customer: {
    id?: string;
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: Address;
  billingAddress: Address;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  shippingFee: number;
  gstTax: {
    cgst: number;
    sgst: number;
    igst: number;
    ratePercent: number;
  };
  totalAmount: number;
  paymentMethod: "razorpay" | "cod";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentTransactionId?: string;
  orderStatus: OrderStatus;
  shipment: ShipmentDetails;
  statusTimeline: OrderTimelineEvent[];
  invoiceNumber: string;
  costAnalysis: {
    totalProductCost: number;
    totalPackagingCost: number;
    shippingExpense: number;
    gatewayFee: number;
    grossProfit: number;
    grossMarginPercent: number;
  };
  notes?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "store_manager" | "order_manager" | "inventory_manager" | "finance_manager";
  lastLogin: string;
}

export interface StoreSettings {
  storeName: string;
  phone: string;
  email: string;
  address: {
    street: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  gstin: string;
  currency: string;
  baseShippingWeightGrams: number;
  baseShippingFee: number;
  extraWeightStepGrams: number;
  extraWeightStepFee: number;
  expressShippingFee: number;
  codFee: number;
  razorpayKeyId: string;
  resendApiKey: string;
  senderEmail: string;
}
