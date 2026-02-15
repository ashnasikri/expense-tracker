"use client";

import { Expense } from "@/lib/types";
import { getCategoryById } from "@/lib/categories";

interface ExpenseItemProps {
  expense: Expense;
}

export default function ExpenseItem({ expense }: ExpenseItemProps) {
  const category = getCategoryById(expense.categoryId);
  const dollars = (expense.amount / 100).toFixed(2);
  const time = new Date(expense.createdAt).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full text-lg ${
          category?.color ?? "bg-cream-dark"
        }`}
      >
        {category?.emoji ?? "🌸"}
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold">{category?.label ?? "Other"}</p>
        <p className="text-xs text-warm-gray">{time}</p>
      </div>
      <p className="text-sm font-bold">${dollars}</p>
    </div>
  );
}
