export const ORDER_INVOICE_ADMIN_EMAILS = [
  "karthik@thenaturalfood.in",
  "thenaturalindia@gmail.com",
] as const;

export interface OrderNotificationRecipients {
  to: string;
  bcc: string[];
  all: string[];
}

/**
 * Resolves all recipients for order invoice & confirmation emails:
 * - Client email as primary recipient (`to`)
 * - Admin copies (`karthik@thenaturalfood.in`, `thenaturalindia@gmail.com`) in `bcc`
 *   with case-insensitive deduplication.
 */
export function buildOrderNotificationRecipients(
  clientEmail: string
): OrderNotificationRecipients {
  const normalizedClient = clientEmail.trim();
  const seen = new Set<string>();

  if (normalizedClient) {
    seen.add(normalizedClient.toLowerCase());
  }

  const bcc: string[] = [];
  for (const adminEmail of ORDER_INVOICE_ADMIN_EMAILS) {
    const key = adminEmail.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      bcc.push(adminEmail);
    }
  }

  const all = normalizedClient
    ? [normalizedClient, ...bcc]
    : [...ORDER_INVOICE_ADMIN_EMAILS];

  return {
    to: normalizedClient,
    bcc,
    all,
  };
}
