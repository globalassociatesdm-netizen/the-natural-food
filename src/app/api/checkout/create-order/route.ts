import { NextResponse } from 'next/server';
import { initialProducts, initialCoupons, initialStoreSettings } from '@/data/mockData';
import { calculatePackageWeightGrams, calculateWeightBasedShippingFee } from '@/lib/shipping';
import { isDatabaseConfigured, prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

interface ClientItemInput {
  productId?: string;
  variantId?: string;
  product?: { id: string };
  variant?: { id: string };
  quantity: number;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, couponCode, shippingAddress, billingAddress, paymentMethod, shippingMethod, customer } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty or invalid' }, { status: 400 });
    }

    if (!shippingAddress || !shippingAddress.pincode || (!shippingAddress.street && !shippingAddress.streetAddress)) {
      return NextResponse.json({ error: 'Shipping address is incomplete' }, { status: 400 });
    }

    // 1. Validate items and compute totals strictly on the server
    let subtotal = 0;
    let totalCost = 0;
    const validatedItems: Array<{
      productId: string;
      name: string;
      variantId: string;
      weight: string;
      sku: string;
      quantity: number;
      unitPrice: number;
      unitCost: number;
      mrp: number;
      total: number;
      image: string;
    }> = [];

    for (const item of items as ClientItemInput[]) {
      const prodId = item.productId || item.product?.id;
      const varId = item.variantId || item.variant?.id;

      const product = initialProducts.find((p) => p.id === prodId);
      if (!product) {
        return NextResponse.json({ error: `Product ${prodId} not found` }, { status: 404 });
      }

      const variant = product.variants.find((v) => v.id === varId);
      if (!variant) {
        return NextResponse.json({ error: `Variant ${varId} not found` }, { status: 404 });
      }

      if (variant.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name} (${variant.weight}). Available: ${variant.stock}` },
          { status: 400 }
        );
      }

      const lineTotal = variant.price * item.quantity;
      subtotal += lineTotal;

      // Section 12 Cost snapshot
      const unitCost =
        product.costing.purchaseCost +
        product.costing.packagingCost +
        product.costing.inboundFreight +
        product.costing.packingLabour;
      totalCost += unitCost * item.quantity;

      validatedItems.push({
        productId: product.id,
        name: product.name,
        variantId: variant.id,
        weight: variant.weight,
        sku: variant.sku,
        quantity: item.quantity,
        unitPrice: variant.price,
        unitCost,
        mrp: variant.mrp,
        total: lineTotal,
        image: product.images[0] || '/images/logo.webp',
      });
    }

    // 2. Validate and apply coupon
    let discountAmount = 0;
    let appliedCoupon = null;

    if (couponCode) {
      const coupon = initialCoupons.find(
        (c) => c.code.toUpperCase() === couponCode.trim().toUpperCase() && c.isActive
      );
      if (coupon) {
        if (!coupon.minOrderValue || subtotal >= coupon.minOrderValue) {
          if (coupon.discountType === 'percentage') {
            discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
            if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
              discountAmount = coupon.maxDiscount;
            }
          } else {
            discountAmount = coupon.discountValue;
          }
          appliedCoupon = coupon.code;
        }
      }
    }

    // 3. Weight-based delivery calculation (Up to 1 kg: ₹100; +₹50 per extra 500g)
    const totalWeightGrams = calculatePackageWeightGrams(validatedItems);
    const expressSurcharge = shippingMethod === 'express' ? initialStoreSettings.expressShippingFee : 0;
    const deliveryCharge = calculateWeightBasedShippingFee(totalWeightGrams) + expressSurcharge;

    // 4. Tax calculation (5% Composite GST included in retail price)
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const taxTotal = Math.round((discountedSubtotal * 5) / 105);
    const isTamilNadu =
      shippingAddress.state?.toLowerCase().includes('tamil') ||
      shippingAddress.pincode?.startsWith('641') ||
      shippingAddress.pincode?.startsWith('642');

    const cgst = isTamilNadu ? Math.round(taxTotal / 2) : 0;
    const sgst = isTamilNadu ? Math.round(taxTotal / 2) : 0;
    const igst = isTamilNadu ? 0 : taxTotal;

    const totalAmount = discountedSubtotal + deliveryCharge;

    // 5. Profit calculations (Section 12)
    const gatewayFee = Math.round(totalAmount * 0.02); // 2% Razorpay fee
    const grossProfit = Math.max(0, discountedSubtotal - totalCost - gatewayFee);
    const grossMarginPercent = Math.round((grossProfit / totalAmount) * 10000) / 100;

    // 6. Generate order identifiers
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `TNF-2026-${randomDigits}`;
    const invoiceNumber = `INV-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const sessionUser = await getSessionUser().catch(() => null);

    const statusTimeline = [
      {
        status: 'confirmed',
        timestamp: new Date().toISOString(),
        title: 'Order Placed Successfully',
        description:
          paymentMethod === 'cod'
            ? 'Cash on delivery confirmed.'
            : 'Order registered for Razorpay payment verification.',
      },
    ];

    const orderRecord = {
      id: `ord_${Date.now()}_${randomDigits}`,
      orderNumber,
      invoiceNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      customer: {
        id: sessionUser?.id,
        name: customer?.name || shippingAddress.fullName,
        email: customer?.email || sessionUser?.email || 'customer@example.com',
        phone: customer?.phone || shippingAddress.phone,
      },
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      items: validatedItems,
      subtotal,
      discountAmount,
      couponCode: appliedCoupon,
      shippingFee: deliveryCharge,
      gstTax: {
        cgst,
        sgst,
        igst,
        ratePercent: 5,
      },
      totalAmount,
      orderStatus: 'confirmed',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      paymentMethod: paymentMethod || 'razorpay',
      costAnalysis: {
        totalProductCost: totalCost,
        totalPackagingCost: validatedItems.length * 35,
        shippingExpense: 65,
        gatewayFee,
        grossProfit,
        grossMarginPercent,
      },
    };

    // 7. Razorpay Order Creation payload (Amount in paise)
    const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_7NaturalFood2026';
    const razorpayOrder = {
      id: `order_rzp_${Date.now()}`,
      amount: totalAmount * 100, // in paise
      currency: 'INR',
      receipt: orderNumber,
      keyId: razorpayKeyId,
    };

    // Persist order, items, payment, shipment & inventory decrement in Hostinger MySQL
    if (isDatabaseConfigured()) {
      await prisma.$transaction(async (tx) => {
        await tx.order.create({
          data: {
            id: orderRecord.id,
            orderNumber,
            invoiceNumber,
            userId: sessionUser?.id || null,
            customerName: orderRecord.customer.name,
            customerEmail: orderRecord.customer.email,
            customerPhone: orderRecord.customer.phone,
            shippingAddressJson: JSON.stringify(orderRecord.shippingAddress),
            billingAddressJson: JSON.stringify(orderRecord.billingAddress),
            subtotal,
            discountAmount,
            couponCode: appliedCoupon,
            shippingFee: deliveryCharge,
            cgst,
            sgst,
            igst,
            gstRatePercent: 5,
            totalAmount,
            paymentMethod: paymentMethod === 'cod' ? 'cod' : 'razorpay',
            paymentStatus: paymentMethod === 'cod' ? 'pending' : 'authorized',
            orderStatus: 'confirmed',
            statusTimelineJson: JSON.stringify(statusTimeline),
            totalProductCost: totalCost,
            totalPackagingCost: orderRecord.costAnalysis.totalPackagingCost,
            shippingExpense: 65,
            gatewayFee,
            grossProfit,
            grossMarginPercent,
            items: {
              create: validatedItems.map((it) => ({
                productId: it.productId,
                variantId: it.variantId,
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
                provider: paymentMethod === 'cod' ? 'cod' : 'razorpay',
                providerOrderId: razorpayOrder.id,
                amount: totalAmount,
                currency: 'INR',
                status: paymentMethod === 'cod' ? 'pending' : 'authorized',
              },
            },
            shipment: {
              create: {
                provider: 'Shiprocket',
                courierName: shippingMethod === 'express' ? 'BlueDart Express Air' : 'Delhivery Surface',
                status: 'Confirmed & In Queue',
              },
            },
          },
        });

        for (const it of validatedItems) {
          await tx.inventory.updateMany({
            where: { variantId: it.variantId, quantity: { gte: it.quantity } },
            data: { quantity: { decrement: it.quantity } },
          });
        }
      });
    }

    return NextResponse.json({
      success: true,
      order: orderRecord,
      razorpayOrder,
    });
  } catch (error: unknown) {
    console.error('Order creation error:', error);
    const message = error instanceof Error ? error.message : 'Failed to create order on server';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
