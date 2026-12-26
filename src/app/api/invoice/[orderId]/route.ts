import { NextResponse } from 'next/server';
import { initialOrders } from '@/data/mockData';
import { Order } from '@/types';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;

  // Find order in mock database or parse request
  const matchedOrder = initialOrders.find(
    (o) => o.id === orderId || o.orderNumber === orderId
  );

  const order: Order = matchedOrder || {
    id: orderId,
    orderNumber: orderId.startsWith('TNF') ? orderId : `TNF-2026-${orderId.slice(-4)}`,
    invoiceNumber: `INV-2026-${orderId.slice(-5)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    customer: {
      name: 'Gowri Shankar',
      email: 'gowri@example.com',
      phone: '+91 93800 48373',
    },
    shippingAddress: {
      id: 'addr-demo',
      fullName: 'Gowri Shankar',
      phone: '+91 93800 48373',
      email: 'gowri@example.com',
      streetAddress: '5, Robertson Rd, Near Milk Company, R.S. Puram',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      pincode: '641002',
    },
    billingAddress: {
      id: 'addr-demo',
      fullName: 'Gowri Shankar',
      phone: '+91 93800 48373',
      email: 'gowri@example.com',
      streetAddress: '5, Robertson Rd, Near Milk Company, R.S. Puram',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      pincode: '641002',
    },
    items: [
      {
        productId: 'prod-almonds',
        variantId: 'var-alm-500g',
        name: 'Premium California Almonds (Badam)',
        weight: '500g',
        sku: 'TNF-ALM-500G',
        unitPrice: 549,
        unitCost: 320,
        mrp: 699,
        quantity: 2,
        total: 1098,
        image: '/images/logo.webp',
      },
    ],
    subtotal: 1098,
    discountAmount: 0,
    shippingFee: 100,
    gstTax: {
      cgst: 26.14,
      sgst: 26.14,
      igst: 0,
      ratePercent: 5,
    },
    totalAmount: 1198,
    paymentMethod: 'razorpay',
    paymentStatus: 'paid',
    orderStatus: 'confirmed',
    shipment: {
      provider: 'Shiprocket',
      courierName: 'TNF Local Express',
      awb: 'AWB938481029',
      status: 'Shipped',
    },
    statusTimeline: [],
    costAnalysis: {
      totalProductCost: 640,
      totalPackagingCost: 70,
      shippingExpense: 65,
      gatewayFee: 19.96,
      grossProfit: 203.04,
      grossMarginPercent: 20.34,
    },
  };

  const invoiceNumber = order.invoiceNumber || `INV-2026-${order.orderNumber.replace('TNF-', '')}`;
  const invoiceDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const discountedSubtotal = order.subtotal - (order.discountAmount || 0);
  const taxableValue = Math.round((discountedSubtotal * 100) / 105);
  const totalTax = discountedSubtotal - taxableValue;
  const isTamilNadu =
    order.shippingAddress?.state?.toLowerCase().includes('tamil') ||
    order.shippingAddress?.pincode?.startsWith('64');
  const cgst = isTamilNadu ? Math.round(totalTax / 2) : 0;
  const sgst = isTamilNadu ? Math.round(totalTax / 2) : 0;
  const igst = isTamilNadu ? 0 : totalTax;

  const invoiceHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Tax Invoice — ${invoiceNumber}</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 24px; color: #1F2937; background: #FFF; }
        .invoice-card { max-width: 800px; margin: 0 auto; border: 1px solid #D1D5DB; padding: 32px; border-radius: 8px; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0B2318; padding-bottom: 20px; }
        .title { color: #0B2318; font-size: 24px; font-weight: 800; margin: 0; }
        .badge { background: #ECFDF5; color: #065F46; padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: 700; text-transform: uppercase; }
        .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th { background: #F3F4F6; padding: 10px 8px; text-align: left; font-size: 12px; text-transform: uppercase; color: #374151; border: 1px solid #E5E7EB; }
        td { padding: 10px 8px; font-size: 13px; border: 1px solid #E5E7EB; }
        .totals-table { width: 340px; margin-left: auto; margin-top: 16px; }
        .totals-table td { border: none; padding: 4px 8px; font-size: 13px; }
        .grand-total { font-size: 16px; font-weight: 800; color: #0B2318; border-top: 2px solid #0B2318 !important; padding-top: 8px !important; }
        .footer { margin-top: 40px; border-top: 1px solid #E5E7EB; padding-top: 20px; display: flex; justify-content: space-between; font-size: 12px; color: #6B7280; }
        .print-btn { background: #0B2318; color: #D4AF37; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 14px; margin-bottom: 16px; }
        @media print {
          .no-print { display: none; }
          body { padding: 0; }
          .invoice-card { border: none; padding: 0; }
        }
      </style>
    </head>
    <body>
      <div style="max-width: 800px; margin: 0 auto;" class="no-print">
        <button class="print-btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
      </div>
      <div class="invoice-card">
        <div class="header">
          <div>
            <h1 class="title">THE NATURAL FOOD</h1>
            <p style="font-size: 13px; color: #4B5563; margin: 4px 0 0 0; line-height: 1.4;">
              5, Robertson Rd, Near Milk Company, R.S. Puram,<br>
              Coimbatore, Tamil Nadu 641002, India.<br>
              <strong>GSTIN:</strong> 33AAHCT1928K1Z5 | <strong>State:</strong> Tamil Nadu (33)<br>
              <strong>Phone:</strong> +91 93800 48373 | <strong>Email:</strong> support@thenaturalfood.in
            </p>
          </div>
          <div style="text-align: right;">
            <span class="badge">TAX INVOICE</span>
            <p style="font-size: 13px; color: #374151; margin: 8px 0 0 0;">
              <strong>Invoice #:</strong> ${invoiceNumber}<br>
              <strong>Invoice Date:</strong> ${invoiceDate}<br>
              <strong>Order #:</strong> ${order.orderNumber}<br>
              <strong>Place of Supply:</strong> ${order.shippingAddress?.state || 'Tamil Nadu'}
            </p>
          </div>
        </div>

        <div class="meta-grid">
          <div>
            <h4 style="margin: 0 0 6px 0; font-size: 13px; text-transform: uppercase; color: #6B7280;">Billed To / Shipped To:</h4>
            <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #1F2937;">
              <strong>${order.customer.name}</strong><br>
              ${order.shippingAddress.streetAddress}<br>
              ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}<br>
              <strong>Phone:</strong> ${order.customer.phone}<br>
              <strong>Email:</strong> ${order.customer.email}
            </p>
          </div>
          <div>
            <h4 style="margin: 0 0 6px 0; font-size: 13px; text-transform: uppercase; color: #6B7280;">Payment Details:</h4>
            <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #1F2937;">
              <strong>Method:</strong> ${order.paymentMethod.toUpperCase()}<br>
              <strong>Status:</strong> ${order.paymentStatus.toUpperCase()}<br>
              <strong>Currency:</strong> INR (₹)
            </p>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Item Description</th>
              <th>HSN</th>
              <th>Pack</th>
              <th style="text-align: center;">Qty</th>
              <th style="text-align: right;">Rate (₹)</th>
              <th style="text-align: right;">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            ${(order.items || [])
              .map(
                (item, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><strong>${item.name}</strong></td>
                <td>0802</td>
                <td>${item.weight}</td>
                <td style="text-align: center;">${item.quantity}</td>
                <td style="text-align: right;">₹${item.unitPrice.toLocaleString('en-IN')}</td>
                <td style="text-align: right;">₹${item.total.toLocaleString('en-IN')}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div style="font-size: 12px; color: #4B5563; max-width: 400px;">
            <p style="margin: 0 0 4px 0;"><strong>Tax Breakup (5% Composite GST on Food Essentials):</strong></p>
            <p style="margin: 0;">• Taxable Value: ₹${taxableValue.toLocaleString('en-IN')}</p>
            ${
              isTamilNadu
                ? `
              <p style="margin: 0;">• CGST (2.5%): ₹${cgst.toLocaleString('en-IN')}</p>
              <p style="margin: 0;">• SGST (2.5%): ₹${sgst.toLocaleString('en-IN')}</p>
            `
                : `
              <p style="margin: 0;">• IGST (5.0%): ₹${igst.toLocaleString('en-IN')}</p>
            `
            }
          </div>
          <table class="totals-table">
            <tr>
              <td>Subtotal</td>
              <td style="text-align: right;">₹${order.subtotal.toLocaleString('en-IN')}</td>
            </tr>
            ${
              order.discountAmount > 0
                ? `
            <tr>
              <td style="color: #059669;">Discount</td>
              <td style="text-align: right; color: #059669;">-₹${order.discountAmount.toLocaleString('en-IN')}</td>
            </tr>`
                : ''
            }
            <tr>
              <td>Shipping / Delivery</td>
              <td style="text-align: right;">₹${order.shippingFee}</td>
            </tr>
            <tr class="grand-total">
              <td>Total Amount (INR)</td>
              <td style="text-align: right;">₹${order.totalAmount.toLocaleString('en-IN')}</td>
            </tr>
          </table>
        </div>

        <div class="footer">
          <div>
            <p style="margin: 0 0 2px 0;"><strong>Terms & Conditions:</strong></p>
            <p style="margin: 0;">Goods once sold are non-transferable. Subject to Coimbatore Jurisdiction.</p>
          </div>
          <div style="text-align: right;">
            <p style="margin: 0 0 30px 0;"><strong>For THE NATURAL FOOD</strong></p>
            <p style="margin: 0; border-top: 1px dashed #9CA3AF; padding-top: 4px;">Authorized Signatory</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return new Response(invoiceHtml, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}
