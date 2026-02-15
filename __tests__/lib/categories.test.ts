import { describe, it, expect } from "vitest";
import { categories, getCategoryById } from "@/lib/categories";

describe("categories", () => {
  it("all 8 categories have id, emoji, label, color", () => {
    expect(categories).toHaveLength(8);
    for (const cat of categories) {
      expect(cat.id).toBeTruthy();
      expect(cat.emoji).toBeTruthy();
      expect(cat.label).toBeTruthy();
      expect(cat.color).toBeTruthy();
    }
  });

  it("getCategoryById returns correct category", () => {
    const food = getCategoryById("food");
    expect(food).toBeDefined();
    expect(food!.label).toBe("Food");
    expect(food!.emoji).toBe("🍜");
  });

  it("getCategoryById returns undefined for invalid id", () => {
    expect(getCategoryById("nonexistent")).toBeUndefined();
  });
});
