import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";

// Mock the storage module to avoid useSyncExternalStore caching issues
let mockExpenses: import("@/lib/types").Expense[] = [];
vi.mock("@/lib/storage", () => ({
  expenseStore: {
    useStore: () => mockExpenses,
    getSnapshot: () => mockExpenses,
    set: (value: import("@/lib/types").Expense[]) => {
      mockExpenses = value;
    },
  },
}));

import { useExpenses } from "@/lib/hooks/useExpenses";

describe("useExpenses", () => {
  beforeEach(() => {
    mockExpenses = [];
  });

  it("addExpense creates expense with cents amount, UUID, and ISO date", () => {
    const { result } = renderHook(() => useExpenses());

    let expense: ReturnType<typeof result.current.addExpense>;
    act(() => {
      expense = result.current.addExpense("food", 1250);
    });

    expect(expense!.amount).toBe(1250);
    expect(expense!.categoryId).toBe("food");
    expect(expense!.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    );
    expect(() => new Date(expense!.createdAt)).not.toThrow();
  });

  it("deleteExpense removes the correct expense", () => {
    const e1 = { id: "aaa", amount: 500, categoryId: "food", createdAt: new Date().toISOString() };
    const e2 = { id: "bbb", amount: 300, categoryId: "coffee", createdAt: new Date().toISOString() };
    mockExpenses = [e2, e1];

    const { result } = renderHook(() => useExpenses());

    act(() => {
      result.current.deleteExpense("aaa");
    });

    expect(mockExpenses).toHaveLength(1);
    expect(mockExpenses[0].id).toBe("bbb");
  });

  it("getTodayTotal sums only today's expenses", () => {
    // Seed store with today's expenses
    mockExpenses = [
      { id: "1", amount: 500, categoryId: "food", createdAt: new Date().toISOString() },
      { id: "2", amount: 300, categoryId: "coffee", createdAt: new Date().toISOString() },
    ];
    const { result } = renderHook(() => useExpenses());

    expect(result.current.getTodayTotal()).toBe(800);
  });

  it("getMonthTotal filters by current month", () => {
    const now = new Date();
    mockExpenses = [
      { id: "1", amount: 1000, categoryId: "food", createdAt: now.toISOString() },
      { id: "2", amount: 2000, categoryId: "coffee", createdAt: now.toISOString() },
      // Old expense from different year
      { id: "3", amount: 9999, categoryId: "food", createdAt: "2020-01-15T00:00:00.000Z" },
    ];
    const { result } = renderHook(() => useExpenses());

    expect(result.current.getMonthTotal()).toBe(3000);
  });

  it("getMonthTotal with categoryId filters by category", () => {
    const now = new Date();
    mockExpenses = [
      { id: "1", amount: 1000, categoryId: "food", createdAt: now.toISOString() },
      { id: "2", amount: 2000, categoryId: "coffee", createdAt: now.toISOString() },
      { id: "3", amount: 500, categoryId: "food", createdAt: now.toISOString() },
    ];
    const { result } = renderHook(() => useExpenses());

    expect(result.current.getMonthTotal("food")).toBe(1500);
  });
});
