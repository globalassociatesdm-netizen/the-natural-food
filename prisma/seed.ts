import { PrismaClient, UserRole } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import { ORDER_INVOICE_ADMIN_EMAILS } from "../src/lib/notifications";
import {
  initialCategories,
  initialCoupons,
  initialOrders,
  initialProducts,
  initialStoreSettings,
} from "../src/data/mockData";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding The Natural Food Hostinger MySQL database...");

  // 1. Store Settings
  await prisma.storeSetting.upsert({
    where: { id: "default" },
    update: {
      storeName: initialStoreSettings.storeName,
      phone: initialStoreSettings.phone,
      email: initialStoreSettings.email,
      street: initialStoreSettings.address.street,
      area: initialStoreSettings.address.area,
      city: initialStoreSettings.address.city,
      state: initialStoreSettings.address.state,
      pincode: initialStoreSettings.address.pincode,
      country: initialStoreSettings.address.country,
      gstin: initialStoreSettings.gstin,
      currency: initialStoreSettings.currency,
      baseShippingWeightGrams: initialStoreSettings.baseShippingWeightGrams,
      baseShippingFee: initialStoreSettings.baseShippingFee,
      extraWeightStepGrams: initialStoreSettings.extraWeightStepGrams,
      extraWeightStepFee: initialStoreSettings.extraWeightStepFee,
      expressShippingFee: initialStoreSettings.expressShippingFee,
      codFee: initialStoreSettings.codFee,
      senderEmail: initialStoreSettings.senderEmail,
      adminNotificationEmailsJson: JSON.stringify(ORDER_INVOICE_ADMIN_EMAILS),
    },
    create: {
      id: "default",
      storeName: initialStoreSettings.storeName,
      phone: initialStoreSettings.phone,
      email: initialStoreSettings.email,
      street: initialStoreSettings.address.street,
      area: initialStoreSettings.address.area,
      city: initialStoreSettings.address.city,
      state: initialStoreSettings.address.state,
      pincode: initialStoreSettings.address.pincode,
      country: initialStoreSettings.address.country,
      gstin: initialStoreSettings.gstin,
      currency: initialStoreSettings.currency,
      baseShippingWeightGrams: initialStoreSettings.baseShippingWeightGrams,
      baseShippingFee: initialStoreSettings.baseShippingFee,
      extraWeightStepGrams: initialStoreSettings.extraWeightStepGrams,
      extraWeightStepFee: initialStoreSettings.extraWeightStepFee,
      expressShippingFee: initialStoreSettings.expressShippingFee,
      codFee: initialStoreSettings.codFee,
      senderEmail: initialStoreSettings.senderEmail,
      adminNotificationEmailsJson: JSON.stringify(ORDER_INVOICE_ADMIN_EMAILS),
    },
  });

  // 2. Seed Admin & Sample Customer Users (hashed with Node scrypt)
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "TnfAdmin@2026";
  const customerPassword = process.env.SEED_CUSTOMER_PASSWORD || "Customer@2026";

  const staffAccounts: Array<{
    name: string;
    email: string;
    phone: string;
    role: UserRole;
  }> = [
    {
      name: "Karthik (Super Admin)",
      email: "admin@thenaturalfood.in",
      phone: "+91 93800 48373",
      role: "super_admin",
    },
    {
      name: "Store Manager",
      email: "karthik@thenaturalfood.in",
      phone: "+91 93800 48373",
      role: "store_manager",
    },
    {
      name: "Finance & GST Desk",
      email: "finance@thenaturalfood.in",
      phone: "+91 93800 48373",
      role: "finance_manager",
    },
    {
      name: "Order Fulfillment Desk",
      email: "orders@thenaturalfood.in",
      phone: "+91 93800 48373",
      role: "order_manager",
    },
  ];

  for (const staff of staffAccounts) {
    await prisma.user.upsert({
      where: { email: staff.email },
      update: { name: staff.name, role: staff.role, phone: staff.phone },
      create: {
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        passwordHash: hashPassword(adminPassword),
        role: staff.role,
      },
    });
  }

  const demoCustomer = await prisma.user.upsert({
    where: { email: "rathika.bala@example.com" },
    update: { name: "Rathika Balasubramanaiyan", phone: "+91 94432 11098" },
    create: {
      name: "Rathika Balasubramanaiyan",
      email: "rathika.bala@example.com",
      phone: "+91 94432 11098",
      passwordHash: hashPassword(customerPassword),
      role: "customer",
    },
  });

  const existingAddrCount = await prisma.address.count({
    where: { userId: demoCustomer.id },
  });
  if (existingAddrCount === 0) {
    await prisma.address.create({
      data: {
        userId: demoCustomer.id,
        fullName: "Rathika Balasubramanaiyan",
        phone: "+91 94432 11098",
        email: "rathika.bala@example.com",
        streetAddress: "142, TVS Nagar, Thadagam Road",
        city: "Coimbatore",
        state: "Tamil Nadu",
        pincode: "641025",
        isDefault: true,
      },
    });
  }

  // 3. Categories
  const categoryMap = new Map<string, string>();
  for (let i = 0; i < initialCategories.length; i++) {
    const cat = initialCategories[i];
    const saved = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        imageUrl: cat.image,
        displayOrder: i,
        isFeatured: cat.featured,
      },
      create: {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        imageUrl: cat.image,
        displayOrder: i,
        isFeatured: cat.featured,
      },
    });
    categoryMap.set(cat.slug, saved.id);
  }

  // 4. Products, Images, Variants & Inventory
  for (const prod of initialProducts) {
    const categoryId =
      categoryMap.get(prod.categorySlug) || categoryMap.values().next().value!;

    await prisma.product.upsert({
      where: { id: prod.id },
      update: {
        name: prod.name,
        slug: prod.slug,
        sku: prod.sku,
        categoryId,
        subcategory: prod.subcategory,
        subProduct: prod.subProduct || null,
        brand: prod.brand,
        shortDescription: prod.shortDescription,
        description: prod.description,
        origin: prod.origin,
        shelfLife: prod.shelfLife,
        storageInstructions: prod.storageInstructions,
        allergens: prod.allergens || null,
        ingredientsJson: JSON.stringify(prod.ingredients),
        nutritionJson: JSON.stringify(prod.nutrition),
        dietaryTagsJson: JSON.stringify(prod.dietaryTags),
        defaultVariantIndex: prod.defaultVariantIndex,
        purchaseCost: prod.costing.purchaseCost,
        packagingCost: prod.costing.packagingCost,
        inboundFreight: prod.costing.inboundFreight,
        packingLabour: prod.costing.packingLabour,
        outboundShippingEstimated: prod.costing.outboundShippingEstimated,
        rating: prod.rating,
        reviewCount: prod.reviewCount,
        isFeatured: prod.isFeatured,
        isBestSeller: prod.isBestSeller,
        status: prod.status,
      },
      create: {
        id: prod.id,
        name: prod.name,
        slug: prod.slug,
        sku: prod.sku,
        categoryId,
        subcategory: prod.subcategory,
        subProduct: prod.subProduct || null,
        brand: prod.brand,
        shortDescription: prod.shortDescription,
        description: prod.description,
        origin: prod.origin,
        shelfLife: prod.shelfLife,
        storageInstructions: prod.storageInstructions,
        allergens: prod.allergens || null,
        ingredientsJson: JSON.stringify(prod.ingredients),
        nutritionJson: JSON.stringify(prod.nutrition),
        dietaryTagsJson: JSON.stringify(prod.dietaryTags),
        defaultVariantIndex: prod.defaultVariantIndex,
        purchaseCost: prod.costing.purchaseCost,
        packagingCost: prod.costing.packagingCost,
        inboundFreight: prod.costing.inboundFreight,
        packingLabour: prod.costing.packingLabour,
        outboundShippingEstimated: prod.costing.outboundShippingEstimated,
        rating: prod.rating,
        reviewCount: prod.reviewCount,
        isFeatured: prod.isFeatured,
        isBestSeller: prod.isBestSeller,
        status: prod.status,
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: prod.id } });
    if (prod.images.length > 0) {
      await prisma.productImage.createMany({
        data: prod.images.map((url, idx) => ({
          productId: prod.id,
          url,
          altText: prod.name,
          sortOrder: idx,
          isPrimary: idx === 0,
        })),
      });
    }

    for (let vIdx = 0; vIdx < prod.variants.length; vIdx++) {
      const variant = prod.variants[vIdx];
      await prisma.productVariant.upsert({
        where: { id: variant.id },
        update: {
          weight: variant.weight,
          sku: variant.sku,
          price: variant.price,
          mrp: variant.mrp,
          discountPercent: variant.discountPercent,
          sortOrder: vIdx,
        },
        create: {
          id: variant.id,
          productId: prod.id,
          weight: variant.weight,
          sku: variant.sku,
          price: variant.price,
          mrp: variant.mrp,
          discountPercent: variant.discountPercent,
          sortOrder: vIdx,
        },
      });

      await prisma.inventory.upsert({
        where: { variantId: variant.id },
        update: { quantity: variant.stock },
        create: {
          variantId: variant.id,
          quantity: variant.stock,
          lowStockThreshold: 15,
        },
      });
    }
  }

  // 5. Coupons (all disabled by default until enabled by Admin)
  for (const coupon of initialCoupons) {
    await prisma.coupon.upsert({
      where: { code: coupon.code },
      update: {
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        minOrderValue: coupon.minOrderValue,
        maxDiscount: coupon.maxDiscount || null,
        description: coupon.description,
        isActive: coupon.isActive,
        expiresAt: coupon.expiresAt ? new Date(coupon.expiresAt) : null,
      },
      create: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        minOrderValue: coupon.minOrderValue,
        maxDiscount: coupon.maxDiscount || null,
        description: coupon.description,
        isActive: coupon.isActive,
        expiresAt: coupon.expiresAt ? new Date(coupon.expiresAt) : null,
        usageCount: coupon.usageCount,
      },
    });
  }

  // 6. Initial Sample Orders
  for (const ord of initialOrders) {
    const existingOrder = await prisma.order.findUnique({
      where: { orderNumber: ord.orderNumber },
    });
    if (existingOrder) continue;

    await prisma.order.create({
      data: {
        id: ord.id,
        orderNumber: ord.orderNumber,
        invoiceNumber: ord.invoiceNumber,
        userId:
          ord.customer.email === demoCustomer.email ? demoCustomer.id : null,
        customerName: ord.customer.name,
        customerEmail: ord.customer.email,
        customerPhone: ord.customer.phone,
        shippingAddressJson: JSON.stringify(ord.shippingAddress),
        billingAddressJson: JSON.stringify(ord.billingAddress),
        subtotal: ord.subtotal,
        discountAmount: ord.discountAmount,
        couponCode: ord.couponCode || null,
        shippingFee: ord.shippingFee,
        cgst: ord.gstTax.cgst,
        sgst: ord.gstTax.sgst,
        igst: ord.gstTax.igst,
        gstRatePercent: ord.gstTax.ratePercent,
        totalAmount: ord.totalAmount,
        paymentMethod: ord.paymentMethod,
        paymentStatus: ord.paymentStatus,
        orderStatus: ord.orderStatus,
        statusTimelineJson: JSON.stringify(ord.statusTimeline),
        totalProductCost: ord.costAnalysis.totalProductCost,
        totalPackagingCost: ord.costAnalysis.totalPackagingCost,
        shippingExpense: ord.costAnalysis.shippingExpense,
        gatewayFee: ord.costAnalysis.gatewayFee,
        grossProfit: ord.costAnalysis.grossProfit,
        grossMarginPercent: ord.costAnalysis.grossMarginPercent,
        items: {
          create: ord.items.map((it) => ({
            productName: it.name,
            weight: it.weight,
            sku: it.sku,
            unitPrice: it.unitPrice,
            unitCost: it.unitCost,
            mrp: it.mrp,
            quantity: it.quantity,
            lineTotal: it.total,
            imageUrl: it.image,
          })),
        },
        payments: {
          create: {
            provider: ord.paymentMethod === "cod" ? "cod" : "razorpay",
            providerPaymentId: ord.paymentTransactionId || null,
            amount: ord.totalAmount,
            currency: "INR",
            status: ord.paymentStatus,
          },
        },
        shipment: {
          create: {
            provider: ord.shipment.provider,
            courierName: ord.shipment.courierName || null,
            awb: ord.shipment.awb || null,
            trackingUrl: ord.shipment.trackingUrl || null,
            status: ord.shipment.status,
            shippedAt: ord.shipment.shippedDate
              ? new Date(ord.shipment.shippedDate)
              : null,
            estimatedDeliveryAt: ord.shipment.estimatedDeliveryDate
              ? new Date(ord.shipment.estimatedDeliveryDate)
              : null,
          },
        },
      },
    });
  }

  console.log("✅ Seed completed successfully!");
}

main()
  .catch((err) => {
    console.error("❌ Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
