import { describe, expect, it } from "vitest";
import {
  buildOrderWhatsAppMessage,
  buildOrderWhatsAppUrl,
  normalizeWhatsAppPhone,
} from "../utils/whatsapp";

describe("WhatsApp order confirmation helpers", () => {
  it("normalizes Colombian 10-digit numbers by prefixing 57 and strips formatting", () => {
    expect(normalizeWhatsAppPhone("300 123-4567")).toBe("573001234567");
    expect(normalizeWhatsAppPhone("+57 311 987 6543")).toBe("573119876543");
    expect(normalizeWhatsAppPhone("123")).toBe("");
  });

  it("builds a direct WhatsApp Web URL with default template", () => {
    const order = {
      orderNumber: "FLR-ABC123",
      customer: {
        name: "Camila",
        phone: "300 123 4567",
        address: "Calle 10 # 15-20",
        description: "Sin azúcar",
      },
      items: [
        { dishId: "bowl_acai", title: "Bowl de Açaí", price: 22000, quantity: 2 },
      ],
      total: 44000,
    };

    const message = buildOrderWhatsAppMessage(order);
    expect(message).toContain("Camila");
    expect(message).toContain("FLR-ABC123");
    expect(message).toContain("2× Bowl de Açaí");
    expect(message).toContain("Calle 10 # 15-20");
    expect(message).toContain("Sin azúcar");
    expect(message).toContain("medio de pago");

    const url = buildOrderWhatsAppUrl(order);
    expect(url).toMatch(/^https:\/\/web\.whatsapp\.com\/send\?phone=573001234567&text=/);
    expect(decodeURIComponent(url.split("text=")[1])).toBe(message);
  });

  it("renders custom templates and omits empty notes cleanly", () => {
    const order = {
      orderNumber: "FLR-9999",
      customer: {
        name: "Mateo",
        phone: "3112345678",
        address: "Carrera 5 # 10-20",
        description: "",
      },
      items: [
        { dishId: "calentado_flore", title: "Calentado Floré", price: 25000, quantity: 1 },
      ],
      total: 25000,
    };

    const customTemplate =
      "🎄 Feliz Navidad {{nombre}}!\nPedido: {{pedido}}\n{{detalle}}\nTotal: {{total}}\nEnvío: {{direccion}}\n{{notas}}";

    const message = buildOrderWhatsAppMessage(order, customTemplate);
    expect(message).toContain("🎄 Feliz Navidad Mateo!");
    expect(message).toContain("Pedido: FLR-9999");
    expect(message).toContain("1× Calentado Floré");
    expect(message).toContain("Envío: Carrera 5 # 10-20");
    expect(message).not.toContain("*Notas:*");
  });
});
