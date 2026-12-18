import { formatCurrency } from "./format";

export const WHATSAPP_VARIABLES = [
  { key: "{{nombre}}", label: "Nombre del cliente" },
  { key: "{{pedido}}", label: "Código del pedido" },
  { key: "{{detalle}}", label: "Detalle de platos" },
  { key: "{{total}}", label: "Total del pedido" },
  { key: "{{direccion}}", label: "Dirección de entrega" },
  { key: "{{notas}}", label: "Notas del cliente" },
  { key: "{{whatsapp}}", label: "WhatsApp del cliente" },
];

export const DEFAULT_WHATSAPP_TEMPLATE = [
  "¡Hola {{nombre}}! 🌸 Te escribimos de *Floré Brunch* para confirmar tu pedido *{{pedido}}*.",
  "",
  "*Detalle del pedido:*",
  "{{detalle}}",
  "",
  "*Total:* {{total}}",
  "*Dirección de entrega:* {{direccion}}",
  "{{notas}}",
  "",
  "¿Nos confirmas si los datos son correctos y qué *medio de pago* prefieres? (Nequi, Daviplata, transferencia o efectivo) 😊",
].join("\n");

/**
 * Normalizes a phone input into clean international digits for WhatsApp Web links.
 * Automatically prepends Colombian country code 57 for 10-digit mobile numbers starting with 3.
 */
export const normalizeWhatsAppPhone = (rawPhone = "") => {
  const digits = String(rawPhone).replace(/[^\d]/g, "");
  if (!digits || digits.length < 10 || digits.length > 15) {
    return "";
  }
  if (digits.length === 10 && digits.startsWith("3")) {
    return `57${digits}`;
  }
  return digits;
};

/**
 * Builds a Floré Brunch WhatsApp confirmation message from a customizable template.
 */
export const buildOrderWhatsAppMessage = (order, template = DEFAULT_WHATSAPP_TEMPLATE) => {
  if (!order) return "";

  const activeTemplate =
    typeof template === "string" && template.trim()
      ? template
      : DEFAULT_WHATSAPP_TEMPLATE;

  const orderCode = order.orderNumber || `#${String(order._id || "").slice(-6)}`;
  const customerName = order.customer?.name || "cliente";
  const address = order.customer?.address || "Por confirmar";
  const phone = order.customer?.phone || "";
  const notes = order.customer?.description?.trim();
  const notasBlock = notes ? `*Notas:* ${notes}` : "";

  const detalle = (order.items || [])
    .map(
      (item) =>
        `• ${item.quantity}× ${item.title} (${formatCurrency(Number(item.price) * item.quantity)})`
    )
    .join("\n");

  const replacements = {
    nombre: customerName,
    pedido: orderCode,
    detalle,
    total: formatCurrency(order.total),
    direccion: address,
    notas: notasBlock,
    whatsapp: phone,
  };

  const rendered = activeTemplate.replace(/\{\{\s*(\w+)\s*\}\}/gi, (match, rawKey) => {
    const key = rawKey.toLowerCase();
    return Object.hasOwn(replacements, key) ? replacements[key] : match;
  });

  return rendered.replace(/\n{3,}/g, "\n\n").trim();
};

/**
 * Builds a direct WhatsApp Web URL opening the customer's chat with the pre-filled message.
 */
export const buildOrderWhatsAppUrl = (order, template = DEFAULT_WHATSAPP_TEMPLATE) => {
  const phone = normalizeWhatsAppPhone(order?.customer?.phone);
  if (!phone) return null;

  const message = buildOrderWhatsAppMessage(order, template);
  return `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
};
