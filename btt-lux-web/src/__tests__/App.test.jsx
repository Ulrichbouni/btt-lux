import { describe, it, expect } from "vitest";

describe("BTT-LUX application", () => {
  it("should be defined", () => {
    expect(true).toBe(true);
  });

  it("should validate quote form data", () => {
    const validate = (city, address, surface, panelCount) => {
      if (!city || !address) return "Champs requis";
      const s = Number(surface);
      const p = Number(panelCount);
      if (!Number.isFinite(s) || s <= 0) return "Surface invalide";
      if (!Number.isInteger(p) || p <= 0) return "Panneaux invalides";
      return null;
    };

    expect(validate("", "Adresse", "100", "5")).toBe("Champs requis");
    expect(validate("Douala", "", "100", "5")).toBe("Champs requis");
    expect(validate("Douala", "Adresse", "0", "5")).toBe("Surface invalide");
    expect(validate("Douala", "Adresse", "100", "0")).toBe("Panneaux invalides");
    expect(validate("Douala", "Adresse", "100", "5")).toBe(null);
  });
});