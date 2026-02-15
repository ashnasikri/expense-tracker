import { describe, it, expect, beforeEach } from "vitest";
import { pickMessage, getBudgetMessage } from "@/lib/encouragement";

describe("encouragement", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("pickMessage returns a string from the correct pool", () => {
    const msg = pickMessage("onLog");
    expect(typeof msg).toBe("string");
    expect(msg.length).toBeGreaterThan(0);
  });

  it("pickMessage avoids consecutive repeats", () => {
    const results: string[] = [];
    for (let i = 0; i < 20; i++) {
      results.push(pickMessage("onLog"));
    }
    for (let i = 1; i < results.length; i++) {
      expect(results[i]).not.toBe(results[i - 1]);
    }
  });

  it('getBudgetMessage returns "positive" variant when ratio < 0.8', () => {
    const result = getBudgetMessage(500, 1000);
    expect(result.variant).toBe("positive");
    expect(typeof result.message).toBe("string");
  });

  it('getBudgetMessage returns "info" variant when ratio is 0.8–1.0', () => {
    const result = getBudgetMessage(900, 1000);
    expect(result.variant).toBe("info");
  });

  it('getBudgetMessage returns "gentle-warning" variant when ratio > 1.0', () => {
    const result = getBudgetMessage(1500, 1000);
    expect(result.variant).toBe("gentle-warning");
  });
});
