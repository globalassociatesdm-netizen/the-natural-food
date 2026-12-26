import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { isDatabaseConfigured, prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature');
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (webhookSecret) {
      if (!signature) {
        return NextResponse.json({ error: 'Missing webhook signature' }, { status: 400 });
      }
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(rawBody)
        .digest('hex');

      if (expectedSignature !== signature) {
        return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 });
      }
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event as string;
    const paymentEntity = payload?.payload?.payment?.entity;
    const providerOrderId = paymentEntity?.order_id as string | undefined;
    const providerPaymentId = paymentEntity?.id as string | undefined;

    console.log(`[TNF Razorpay Webhook] Received event: ${event}`, {
      paymentId: providerPaymentId,
      orderId: providerOrderId,
      amount: paymentEntity?.amount ? paymentEntity.amount / 100 : null,
      status: paymentEntity?.status,
    });

    if (isDatabaseConfigured() && (providerOrderId || providerPaymentId)) {
      const matchedPayment = await prisma.payment.findFirst({
        where: {
          OR: [
            ...(providerOrderId ? [{ providerOrderId }] : []),
            ...(providerPaymentId ? [{ providerPaymentId }] : []),
          ],
        },
      });

      if (matchedPayment) {
        if (event === 'payment.captured') {
          await prisma.$transaction([
            prisma.payment.update({
              where: { id: matchedPayment.id },
              data: {
                status: 'paid',
                providerPaymentId: providerPaymentId || matchedPayment.providerPaymentId,
                rawPayloadJson: rawBody,
              },
            }),
            prisma.order.update({
              where: { id: matchedPayment.orderId },
              data: { paymentStatus: 'paid', orderStatus: 'confirmed' },
            }),
          ]);
        } else if (event === 'payment.failed') {
          await prisma.$transaction([
            prisma.payment.update({
              where: { id: matchedPayment.id },
              data: { status: 'failed', rawPayloadJson: rawBody },
            }),
            prisma.order.update({
              where: { id: matchedPayment.orderId },
              data: { paymentStatus: 'failed' },
            }),
          ]);
        } else if (event === 'refund.created') {
          await prisma.$transaction([
            prisma.payment.update({
              where: { id: matchedPayment.id },
              data: { status: 'refunded', rawPayloadJson: rawBody },
            }),
            prisma.order.update({
              where: { id: matchedPayment.orderId },
              data: { paymentStatus: 'refunded', orderStatus: 'refunded' },
            }),
          ]);
        }
      }
    }

    return NextResponse.json({ received: true, event });
  } catch (error: unknown) {
    console.error('Webhook error:', error);
    const message = error instanceof Error ? error.message : 'Webhook processing failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
