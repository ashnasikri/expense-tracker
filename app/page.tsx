"use client";

import { useExpenses } from "@/lib/hooks/useExpenses";
import { useBudgets } from "@/lib/hooks/useBudgets";
import { categories } from "@/lib/categories";
import CategoryPill from "@/components/ui/CategoryPill";
import ExpenseItem from "@/components/expense/ExpenseItem";
import NudgeCard from "@/components/ui/NudgeCard";
import ProgressRing from "@/components/ui/ProgressRing";
import { getCategoryById } from "@/lib/categories";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { expenses, getTodayTotal, getMonthTotal } = useExpenses();
  const { budgets } = useBudgets();
  const router = useRouter();

  const todayTotal = getTodayTotal();
  const todayExpenses = expenses
    .filter((e) => new Date(e.createdAt).toDateString() === new Date().toDateString())
    .slice(0, 5);

  const budgetsWithSpending = budgets.map((b) => {
    const spent = getMonthTotal(b.categoryId);
    const cat = getCategoryById(b.categoryId);
    return { ...b, spent, category: cat };
  });

  return (
    <div className="flex flex-col gap-6 px-5 pt-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold">Hey there 🌸</h1>
        <p className="mt-1 text-sm text-warm-gray">
          Here&apos;s your day at a glance
        </p>
      </div>

      {/* Today's total */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <p className="text-xs font-bold text-warm-gray">Spent today</p>
        <p className="mt-1 text-3xl font-bold">
          ${(todayTotal / 100).toFixed(2)}
        </p>
      </div>

      {/* Quick log row */}
      <div>
        <p className="mb-3 text-sm font-bold text-warm-gray">Quick log</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.slice(0, 6).map((cat) => (
            <CategoryPill
              key={cat.id}
              category={cat}
              size="sm"
              onClick={() => router.push("/log")}
            />
          ))}
        </div>
      </div>

      {/* Budget progress */}
      {budgetsWithSpending.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-bold text-warm-gray">Budget goals</p>
            <Link href="/budget" className="text-xs font-bold text-lavender-400">
              Edit
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {budgetsWithSpending.map((b) => (
              <div
                key={b.categoryId}
                className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"
              >
                <ProgressRing
                  progress={b.monthlyLimit > 0 ? b.spent / b.monthlyLimit : 0}
                  size={48}
                  strokeWidth={5}
                />
                <div className="flex-1">
                  <p className="text-sm font-bold">
                    {b.category?.emoji} {b.category?.label}
                  </p>
                  <p className="text-xs text-warm-gray">
                    ${(b.spent / 100).toFixed(2)} of $
                    {(b.monthlyLimit / 100).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent expenses */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-bold text-warm-gray">Recent</p>
          {expenses.length > 0 && (
            <Link
              href="/history"
              className="text-xs font-bold text-lavender-400"
            >
              See all
            </Link>
          )}
        </div>
        {todayExpenses.length === 0 ? (
          <NudgeCard
            message="Nothing here yet — and that's perfectly fine! Start whenever you're ready 🌱"
            variant="info"
          />
        ) : (
          <div className="flex flex-col gap-1.5">
            {todayExpenses.map((e) => (
              <ExpenseItem key={e.id} expense={e} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
