"use client";

import { Expense } from "@/lib/types";
import ExpenseItem from "./ExpenseItem";

interface DaySummaryProps {
  date: string;
  expenses: Expense[];
}

export default function DaySummary({ date, expenses }: DaySummaryProps) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const isToday = new Date(date).toDateString() === new Date().toDateString();
  const isYesterday = (() => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return new Date(date).toDateString() === yesterday.toDateString();
  })();

  const label = isToday
    ? "Today"
    : isYesterday
      ? "Yesterday"
      : new Date(date).toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
        });

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-warm-gray">{label}</p>
        <p className="text-xs font-bold text-warm-gray">
          ${(total / 100).toFixed(2)}
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        {expenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} />
        ))}
      </div>
    </div>
  );
}
