import { expenseStore } from "../storage";
import { Expense } from "../types";

export function useExpenses() {
  const expenses = expenseStore.useStore();

  function addExpense(categoryId: string, amount: number, note?: string) {
    const expense: Expense = {
      id: crypto.randomUUID(),
      amount,
      categoryId,
      note,
      createdAt: new Date().toISOString(),
    };
    expenseStore.set([expense, ...expenses]);
    return expense;
  }

  function deleteExpense(id: string) {
    expenseStore.set(expenses.filter((e) => e.id !== id));
  }

  function getTodayTotal(): number {
    const today = new Date().toDateString();
    return expenses
      .filter((e) => new Date(e.createdAt).toDateString() === today)
      .reduce((sum, e) => sum + e.amount, 0);
  }

  function getMonthTotal(categoryId?: string): number {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    return expenses
      .filter((e) => {
        const d = new Date(e.createdAt);
        const matchMonth = d.getMonth() === month && d.getFullYear() === year;
        return categoryId ? matchMonth && e.categoryId === categoryId : matchMonth;
      })
      .reduce((sum, e) => sum + e.amount, 0);
  }

  return { expenses, addExpense, deleteExpense, getTodayTotal, getMonthTotal };
}
