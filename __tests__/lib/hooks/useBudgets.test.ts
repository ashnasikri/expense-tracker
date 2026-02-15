import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";

// Mock the storage module to avoid useSyncExternalStore caching issues
let mockBudgets: import("@/lib/types").Budget[] = [];
vi.mock("@/lib/storage", () => ({
  budgetStore: {
    useStore: () => mockBudgets,
    getSnapshot: () => mockBudgets,
    set: (value: import("@/lib/types").Budget[]) => {
      mockBudgets = value;
    },
  },
}));

import { useBudgets } from "@/lib/hooks/useBudgets";

describe("useBudgets", () => {
  beforeEach(() => {
    mockBudgets = [];
  });

  it("setBudget creates a new budget", () => {
    const { result } = renderHook(() => useBudgets());

    act(() => {
      result.current.setBudget("food", 50000);
    });

    expect(mockBudgets).toHaveLength(1);
    expect(mockBudgets[0].categoryId).toBe("food");
    expect(mockBudgets[0].monthlyLimit).toBe(50000);
  });

  it("setBudget updates existing budget (upsert)", () => {
    mockBudgets = [
      { categoryId: "food", monthlyLimit: 50000, updatedAt: new Date().toISOString() },
    ];
    const { result } = renderHook(() => useBudgets());

    act(() => {
      result.current.setBudget("food", 75000);
    });

    expect(mockBudgets).toHaveLength(1);
    expect(mockBudgets[0].monthlyLimit).toBe(75000);
  });

  it("removeBudget removes by categoryId", () => {
    mockBudgets = [
      { categoryId: "food", monthlyLimit: 50000, updatedAt: new Date().toISOString() },
      { categoryId: "coffee", monthlyLimit: 10000, updatedAt: new Date().toISOString() },
    ];
    const { result } = renderHook(() => useBudgets());

    act(() => {
      result.current.removeBudget("food");
    });

    expect(mockBudgets).toHaveLength(1);
    expect(mockBudgets[0].categoryId).toBe("coffee");
  });

  it("getBudget returns match or undefined", () => {
    mockBudgets = [
      { categoryId: "food", monthlyLimit: 50000, updatedAt: new Date().toISOString() },
    ];
    const { result } = renderHook(() => useBudgets());

    expect(result.current.getBudget("food")).toBeDefined();
    expect(result.current.getBudget("food")!.monthlyLimit).toBe(50000);
    expect(result.current.getBudget("nonexistent")).toBeUndefined();
  });
});
