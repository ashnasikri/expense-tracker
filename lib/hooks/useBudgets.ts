import { budgetStore } from "../storage";
import { Budget } from "../types";

export function useBudgets() {
  const budgets = budgetStore.useStore();

  function setBudget(categoryId: string, monthlyLimit: number) {
    const existing = budgets.findIndex((b) => b.categoryId === categoryId);
    const budget: Budget = {
      categoryId,
      monthlyLimit,
      updatedAt: new Date().toISOString(),
    };
    if (existing >= 0) {
      const updated = [...budgets];
      updated[existing] = budget;
      budgetStore.set(updated);
    } else {
      budgetStore.set([...budgets, budget]);
    }
  }

  function removeBudget(categoryId: string) {
    budgetStore.set(budgets.filter((b) => b.categoryId !== categoryId));
  }

  function getBudget(categoryId: string): Budget | undefined {
    return budgets.find((b) => b.categoryId === categoryId);
  }

  return { budgets, setBudget, removeBudget, getBudget };
}
