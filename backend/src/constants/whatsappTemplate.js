export const WHATSAPP_TEMPLATE_KEY = "whatsapp_order_template";

export const WHATSAPP_TEMPLATE_VARIABLES = [
  { key: "{{nombre}}", label: "Nombre del cliente" },
  { key: "{{pedido}}", label: "Código del pedido" },
  { key: "{{detalle}}", label: "Detalle de platos" },
  { key: "{{total}}", label: "Total del pedido" },
  { key: "{{direccion}}", label: "Dirección de entrega" },
  { key: "{{notas}}", label: "Notas del cliente" },
  { key: "{{whatsapp}}", label: "WhatsApp del cliente" },
];

export const DEFAULT_WHATSAPP_ORDER_TEMPLATE = [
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
