"use client";

import { useExpenses } from "@/lib/hooks/useExpenses";
import DaySummary from "@/components/expense/DaySummary";
import NudgeCard from "@/components/ui/NudgeCard";

export default function HistoryPage() {
  const { expenses } = useExpenses();

  // Group expenses by date
  const grouped = expenses.reduce<Record<string, typeof expenses>>(
    (acc, expense) => {
      const dateKey = new Date(expense.createdAt).toDateString();
      if (!acc[dateKey]) acc[dateKey] = [];
      acc[dateKey].push(expense);
      return acc;
    },
    {}
  );

  const sortedDates = Object.keys(grouped).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="flex flex-col gap-6 px-5 pt-8">
      <div>
        <h1 className="text-2xl font-bold">History</h1>
        <p className="mt-1 text-sm text-warm-gray">
          Everything you&apos;ve tracked so far
        </p>
      </div>

      {sortedDates.length === 0 ? (
        <NudgeCard
          message="A blank page is full of possibility 🌸 Your expenses will show up here once you start logging."
          variant="info"
        />
      ) : (
        <div className="flex flex-col gap-5">
          {sortedDates.map((date) => (
            <DaySummary key={date} date={date} expenses={grouped[date]} />
          ))}
        </div>
      )}
    </div>
  );
}
