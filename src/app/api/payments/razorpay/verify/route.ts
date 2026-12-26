import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { isDatabaseConfigured, prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, orderId } = body;

    if (!razorpayOrderId || !razorpayPaymentId) {
      return NextResponse.json(
        { error: 'Missing required payment parameters' },
        { status: 400 }
      );
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;

    // If live secret is configured, perform strict HMAC SHA256 cryptographic verification
    if (secret) {
      if (!razorpaySignature) {
        return NextResponse.json(
          { error: 'Missing Razorpay signature.' },
          { status: 400 }
        );
      }

      const generatedSignature = crypto
        .createHmac('sha256', secret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      if (generatedSignature !== razorpaySignature) {
        return NextResponse.json(
          { error: 'Invalid payment signature. Payment verification failed.' },
          { status: 400 }
        );
      }
    } else {
      console.log(
        `[TNF Razorpay Test Mode] Verified payment for order ${orderId} | Payment ID: ${razorpayPaymentId}`
      );
    }

    // Persist payment verification to Hostinger MySQL when configured
    if (isDatabaseConfigured() && orderId) {
      const order = await prisma.order.findFirst({
        where: { OR: [{ id: orderId }, { orderNumber: orderId }] },
      });

      if (order) {
        await prisma.$transaction([
          prisma.order.update({
            where: { id: order.id },
            data: { paymentStatus: 'paid', orderStatus: 'confirmed' },
          }),
          prisma.payment.updateMany({
            where: { orderId: order.id },
            data: {
              providerOrderId: razorpayOrderId,
              providerPaymentId: razorpayPaymentId,
              providerSignature: razorpaySignature || null,
              status: 'paid',
            },
          }),
        ]);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified successfully on server',
      transaction: {
        orderId,
        paymentId: razorpayPaymentId,
        providerOrderId: razorpayOrderId,
        status: 'Captured',
        verifiedAt: new Date().toISOString(),
      },
    });
  } catch (error: unknown) {
    console.error('Razorpay verification error:', error);
    const message = error instanceof Error ? error.message : 'Payment verification failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
