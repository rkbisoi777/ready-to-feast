import { site } from "@/data/site";
import { getProductSync } from "./catalog";
import { formatPrice } from "./format";
import type { Customer, LineItem, Order } from "./types";

export const LIMITS: Record<keyof Customer, number> = { name: 80, phone: 15, address: 300, area: 30, pincode: 6, notes: 200 };

/** Trim, cap length and strip WhatsApp formatting characters from user input. */
const clean = (v: string | undefined, max: number) => (v ?? "").replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim().slice(0, max);

export function orderTotal(items: LineItem[]): number {
  return items.reduce((sum, i) => sum + (getProductSync(i.handle)?.price.amount ?? 0) * i.quantity, 0);
}

export function orderText(order: Order): string {
  const raw = order.customer;
  const c = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, clean(v, LIMITS[k as keyof Customer] ?? 200)])) as Customer;
  const lines = order.items.map((i) => {
    const p = getProductSync(i.handle);
    return `• ${p?.title ?? i.handle}${p ? ` (${p.pack.weight})` : ""} × ${i.quantity}`;
  });
  return [
    `*New order – ${site.name}*`,
    "",
    ...lines,
    "",
    `*Total:* ${formatPrice(orderTotal(order.items))}`,
    `*Payment:* Online (prepaid)`,
    "",
    `*Name:* ${c.name}`,
    `*Phone:* ${c.phone}`,
    `*Address:* ${c.address}, ${c.area} - ${c.pincode}`,
    c.notes ? `*Notes:* ${c.notes}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function whatsappLink(text: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Sends the order by email (Web3Forms) and returns the WhatsApp link to open.
 * To move to Shopify later, replace this with a cart/checkout creation call.
 */
export async function submitOrder(order: Order, botcheck = false): Promise<{ emailed: boolean; whatsappUrl: string }> {
  const text = orderText(order);
  let emailed = false;
  // Honeypot filled in = a bot. Pretend success, send nothing.
  if (botcheck) return { emailed: true, whatsappUrl: whatsappLink(text) };
  if (site.web3formsKey) {
    try {
      // Don't keep the customer waiting on the email copy: give up after 5 seconds.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: AbortSignal.timeout(5000),
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New order from ${order.customer.name} – ${formatPrice(orderTotal(order.items))}`,
          from_name: site.name,
          message: text.replace(/\*/g, ""),
          botcheck: false,
        }),
      });
      emailed = res.ok;
    } catch {
      emailed = false;
    }
  }
  return { emailed, whatsappUrl: whatsappLink(text) };
}
