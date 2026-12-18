import { describe, expect, it } from "vitest";
import { formatCurrency } from "../utils/format";

describe("formatCurrency", () => {
  it("formats COP amounts cleanly without decimals", () => {
    const formatted = formatCurrency(22000, "es");
    expect(formatted).toContain("22");
    expect(formatted).not.toContain(",00");
  });

  it("handles zero and invalid inputs safely", () => {
    expect(formatCurrency(0, "es")).toContain("0");
    expect(formatCurrency(undefined, "es")).toContain("0");
  });
});
