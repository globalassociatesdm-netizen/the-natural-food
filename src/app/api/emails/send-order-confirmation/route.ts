import { NextResponse } from 'next/server';
import { buildOrderNotificationRecipients } from '@/lib/notifications';
import { getSiteUrl } from '@/lib/site';

interface EmailLineItem {
  productName?: string;
  name?: string;
  weight?: string;
  packSize?: string;
  sku?: string;
  quantity?: number;
  unitPrice?: number;
  total?: number;
  totalLinePrice?: number;
}

export async function POST(request: Request) {
  try {
    const { order } = await request.json();

    if (!order || !order.customer?.email) {
      return NextResponse.json(
        { error: 'Missing order details or recipient email' },
        { status: 400 }
      );
    }

    const {
      orderNumber,
      invoiceNumber: rawInvoiceNumber,
      customer,
      items,
      subtotal,
      discountAmount = 0,
      couponCode,
      shippingFee,
      deliveryCharge: rawDeliveryCharge,
      gstTax,
      cgst: topCgst,
      sgst: topSgst,
      igst: topIgst,
      totalAmount,
      shippingAddress,
      paymentMethod,
      paymentStatus,
    } = order;

    const invoiceNumber =
      rawInvoiceNumber ||
      `INV-2026-${String(orderNumber || '').replace('TNF-', '')}`;
    const resolvedDeliveryCharge = Number(shippingFee ?? rawDeliveryCharge ?? 0);
    const resolvedCgst = Number(gstTax?.cgst ?? topCgst ?? 0);
    const resolvedSgst = Number(gstTax?.sgst ?? topSgst ?? 0);
    const resolvedIgst = Number(gstTax?.igst ?? topIgst ?? 0);
    const streetLine =
      shippingAddress?.streetAddress || shippingAddress?.street || '';

    const recipients = buildOrderNotificationRecipients(customer.email);

    // Build items HTML rows
    const itemsHtml = (items || [])
      .map(
        (item: EmailLineItem) => `
        <tr style="border-bottom: 1px solid #E8ECE9;">
          <td style="padding: 12px 8px; font-size: 14px; color: #1F2937;">
            <strong>${item.productName || item.name}</strong><br/>
            <span style="font-size: 12px; color: #6B7280;">Pack Size: ${item.weight || item.packSize || 'Standard'} | SKU: ${item.sku || 'N/A'}</span>
          </td>
          <td style="padding: 12px 8px; text-align: center; font-size: 14px; color: #1F2937;">${item.quantity}</td>
          <td style="padding: 12px 8px; text-align: right; font-size: 14px; color: #1F2937;">₹${(item.unitPrice || 0).toLocaleString('en-IN')}</td>
          <td style="padding: 12px 8px; text-align: right; font-size: 14px; font-weight: 600; color: #0B2318;">₹${(item.total ?? item.totalLinePrice ?? (item.unitPrice || 0) * (item.quantity || 1)).toLocaleString('en-IN')}</td>
        </tr>
      `
      )
      .join('');

    const taxSummaryLine =
      resolvedIgst > 0
        ? `Includes 5% Composite GST (IGST: ₹${resolvedIgst})`
        : `Includes 5% Composite GST (CGST: ₹${resolvedCgst}, SGST: ₹${resolvedSgst})`;

    const siteUrl = getSiteUrl();

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Invoice & Order Confirmation — The Natural Food</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #FAF8F5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #FAF8F5; padding: 32px 16px;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; border: 1px solid #E5E7EB; box-shadow: 0 4px 12px rgba(0,0,0,0.04);">
                
                <!-- HEADER -->
                <tr>
                  <td style="background-color: #0B2318; padding: 32px 24px; text-align: center;">
                    <h1 style="color: #D4AF37; margin: 0 0 8px 0; font-size: 24px; letter-spacing: 1px; font-weight: 700;">THE NATURAL FOOD</h1>
                    <p style="color: #E2E8F0; margin: 0; font-size: 13px; letter-spacing: 0.5px;">Pure. Fresh. Nutritious. From Coimbatore with Care.</p>
                  </td>
                </tr>

                <!-- ORDER CONFIRMATION BANNER -->
                <tr>
                  <td style="padding: 32px 24px 16px 24px;">
                    <span style="background-color: #ECFDF5; color: #065F46; padding: 6px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; text-transform: uppercase;">Tax Invoice & Order Confirmed</span>
                    <h2 style="color: #0B2318; font-size: 22px; margin: 16px 0 8px 0;">Thank you for your order, ${customer.name}!</h2>
                    <p style="color: #4B5563; font-size: 14px; line-height: 1.6; margin: 0;">Please find your tax invoice and order summary below. Our packing team in Coimbatore is preparing your harvest-fresh selection for dispatch.</p>
                  </td>
                </tr>

                <!-- ORDER DETAILS META -->
                <tr>
                  <td style="padding: 0 24px 24px 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F9FAFB; border-radius: 8px; padding: 16px;">
                      <tr>
                        <td width="50%" style="font-size: 13px; color: #6B7280;">Order Number: <strong style="color: #0B2318;">${orderNumber}</strong></td>
                        <td width="50%" style="font-size: 13px; color: #6B7280; text-align: right;">Invoice No: <strong style="color: #0B2318;">${invoiceNumber}</strong></td>
                      </tr>
                      <tr>
                        <td width="50%" style="font-size: 13px; color: #6B7280; padding-top: 8px;">Date: <strong style="color: #0B2318;">${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></td>
                        <td width="50%" style="font-size: 13px; color: #6B7280; text-align: right; padding-top: 8px;">Payment: <strong style="color: #0B2318;">${(paymentMethod || 'razorpay').toUpperCase()} (${(paymentStatus || 'paid').toUpperCase()})</strong></td>
                      </tr>
                      <tr>
                        <td width="50%" style="font-size: 13px; color: #6B7280; padding-top: 8px;">Customer: <strong style="color: #0B2318;">${customer.email}</strong></td>
                        <td width="50%" style="font-size: 13px; color: #6B7280; text-align: right; padding-top: 8px;">Delivery: <strong style="color: #0B2318;">Weight-Based Courier</strong></td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- ITEMS TABLE -->
                <tr>
                  <td style="padding: 0 24px 16px 24px;">
                    <h3 style="color: #0B2318; font-size: 16px; margin: 0 0 12px 0;">Invoice Line Items</h3>
                    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
                      <thead>
                        <tr style="border-bottom: 2px solid #E5E7EB; background-color: #F8FAF9;">
                          <th style="padding: 10px 8px; text-align: left; font-size: 12px; color: #4B5563; text-transform: uppercase;">Product</th>
                          <th style="padding: 10px 8px; text-align: center; font-size: 12px; color: #4B5563; text-transform: uppercase;">Qty</th>
                          <th style="padding: 10px 8px; text-align: right; font-size: 12px; color: #4B5563; text-transform: uppercase;">Price</th>
                          <th style="padding: 10px 8px; text-align: right; font-size: 12px; color: #4B5563; text-transform: uppercase;">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${itemsHtml}
                      </tbody>
                    </table>
                  </td>
                </tr>

                <!-- TOTALS -->
                <tr>
                  <td style="padding: 0 24px 24px 24px;">
                    <table width="100%" cellpadding="4" cellspacing="0" style="border-top: 1px solid #E5E7EB; padding-top: 12px;">
                      <tr>
                        <td style="font-size: 14px; color: #6B7280;">Subtotal</td>
                        <td style="font-size: 14px; color: #1F2937; text-align: right; font-weight: 500;">₹${(subtotal || 0).toLocaleString('en-IN')}</td>
                      </tr>
                      ${
                        discountAmount > 0
                          ? `
                      <tr>
                        <td style="font-size: 14px; color: #059669;">Coupon Discount (${couponCode || 'Discount'})</td>
                        <td style="font-size: 14px; color: #059669; text-align: right; font-weight: 600;">-₹${discountAmount.toLocaleString('en-IN')}</td>
                      </tr>`
                          : ''
                      }
                      <tr>
                        <td style="font-size: 14px; color: #6B7280;">Delivery Charges</td>
                        <td style="font-size: 14px; color: #1F2937; text-align: right; font-weight: 500;">
                          ₹${resolvedDeliveryCharge}
                        </td>
                      </tr>
                      <tr>
                        <td style="font-size: 12px; color: #9CA3AF;">${taxSummaryLine}</td>
                        <td style="font-size: 12px; color: #9CA3AF; text-align: right;">Inclusive</td>
                      </tr>
                      <tr style="border-top: 2px solid #0B2318; padding-top: 8px;">
                        <td style="font-size: 16px; font-weight: 700; color: #0B2318;">Grand Total</td>
                        <td style="font-size: 18px; font-weight: 800; color: #0B2318; text-align: right;">₹${(totalAmount || 0).toLocaleString('en-IN')}</td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- SHIPPING ADDRESS -->
                <tr>
                  <td style="padding: 0 24px 32px 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="border-top: 1px solid #E5E7EB; padding-top: 16px;">
                      <tr>
                        <td>
                          <h4 style="margin: 0 0 6px 0; color: #0B2318; font-size: 14px;">Shipping Address</h4>
                          <p style="margin: 0; font-size: 13px; color: #4B5563; line-height: 1.5;">
                            ${shippingAddress?.fullName || customer.name}<br/>
                            ${streetLine}${shippingAddress?.landmark ? ', ' + shippingAddress.landmark : ''}<br/>
                            ${shippingAddress?.city || ''}, ${shippingAddress?.state || ''} - ${shippingAddress?.pincode || ''}<br/>
                            Phone: ${shippingAddress?.phone || customer.phone}
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- ACTION BUTTONS -->
                <tr>
                  <td align="center" style="padding: 0 24px 32px 24px;">
                    <a href="${siteUrl}/api/invoice/${encodeURIComponent(orderNumber)}" style="background-color: #FFFFFF; color: #0B2318; border: 1px solid #0B2318; text-decoration: none; padding: 12px 22px; border-radius: 8px; font-weight: 600; font-size: 13px; display: inline-block; margin-right: 8px;">View Tax Invoice</a>
                    <a href="${siteUrl}/track-order?orderId=${encodeURIComponent(orderNumber)}" style="background-color: #0B2318; color: #D4AF37; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; font-size: 13px; display: inline-block; letter-spacing: 0.5px;">Track Order Live</a>
                  </td>
                </tr>

                <!-- FOOTER -->
                <tr>
                  <td style="background-color: #F9FAFB; padding: 24px; text-align: center; border-top: 1px solid #E5E7EB;">
                    <p style="font-size: 13px; color: #4B5563; margin: 0 0 4px 0;">Need help with your order?</p>
                    <p style="font-size: 13px; color: #1F2937; margin: 0 0 12px 0;">
                      Call: <strong>+91 93800 48373</strong> | Email: <strong>support@thenaturalfood.in</strong>
                    </p>
                    <p style="font-size: 11px; color: #9CA3AF; margin: 0;">
                      The Natural Food, 5, Robertson Rd, Near Milk Company, R.S. Puram, Coimbatore, Tamil Nadu 641002, India.<br/>
                      GSTIN: 33AAHCT1928K1Z5 | FSSAI Lic. Verified
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const subject = `Invoice ${invoiceNumber} & Order Confirmed: ${orderNumber} — The Natural Food`;

    // Dispatch via Resend API if API Key is configured
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'The Natural Food <support@thenaturalfood.in>',
          to: [recipients.to],
          ...(recipients.bcc.length > 0 ? { bcc: recipients.bcc } : {}),
          subject,
          html: emailHtml,
        }),
      });

      const resendData = await response.json();
      if (!response.ok) {
        return NextResponse.json(
          {
            success: false,
            provider: 'Resend',
            error: resendData?.message || 'Failed to dispatch invoice email via Resend',
            data: resendData,
          },
          { status: response.status }
        );
      }

      return NextResponse.json({
        success: true,
        provider: 'Resend',
        recipients: recipients.all,
        clientEmail: recipients.to,
        adminCopies: recipients.bcc,
        data: resendData,
      });
    }

    // Fallback: Test mode simulation (renders full invoice email and records all recipients)
    console.log(
      `[TNF Invoice Email Dispatch Simulated] Order ${orderNumber} (${invoiceNumber}) sent to client: ${recipients.to}, admin copies: ${recipients.bcc.join(', ')}`
    );
    return NextResponse.json({
      success: true,
      provider: 'TestMode',
      recipients: recipients.all,
      clientEmail: recipients.to,
      adminCopies: recipients.bcc,
      subject,
      message: `Invoice order confirmation rendered for ${recipients.all.join(', ')} (test mode active without RESEND_API_KEY)`,
      previewHtml: emailHtml,
    });
  } catch (error: unknown) {
    console.error('Email dispatch error:', error);
    const message = error instanceof Error ? error.message : 'Failed to send transactional email';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
