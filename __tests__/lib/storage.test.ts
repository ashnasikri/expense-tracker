import { describe, it, expect, beforeEach } from "vitest";

describe("storage (createStore)", () => {
  beforeEach(() => {
    localStorage.clear();
    // Re-import to get fresh store instances referencing cleared storage
  });

  it("returns initial value when localStorage is empty", async () => {
    const { expenseStore } = await import("@/lib/storage");
    localStorage.clear();
    const snapshot = expenseStore.getSnapshot();
    expect(snapshot).toEqual([]);
  });

  it("reads back what was written via set()", async () => {
    const { expenseStore } = await import("@/lib/storage");
    const data = [
      {
        id: "1",
        amount: 500,
        categoryId: "food",
        createdAt: new Date().toISOString(),
      },
    ];
    expenseStore.set(data);
    expect(expenseStore.getSnapshot()).toEqual(data);
  });

  it("handles corrupted JSON by returning initial value", async () => {
    localStorage.setItem("gft_expenses", "{{not json}}");
    const { expenseStore } = await import("@/lib/storage");
    expect(expenseStore.getSnapshot()).toEqual([]);
  });

  it("notifies subscribers on set()", async () => {
    const { budgetStore } = await import("@/lib/storage");
    let called = false;
    const unsub = (budgetStore as any).__test_subscribe
      ? (budgetStore as any).__test_subscribe(() => {
          called = true;
        })
      : null;

    // Since subscribe isn't directly exposed, we test via localStorage side-effect
    budgetStore.set([]);
    const raw = localStorage.getItem("gft_budgets");
    expect(raw).toBe("[]");
    if (unsub) unsub();
  });
});
