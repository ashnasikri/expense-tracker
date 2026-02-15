"use client";

import { Category } from "@/lib/types";
import ProgressRing from "@/components/ui/ProgressRing";

interface BudgetProgressCardProps {
  category: Category;
  spent: number; // cents
  limit: number; // cents
}

export default function BudgetProgressCard({
  category,
  spent,
  limit,
}: BudgetProgressCardProps) {
  const progress = limit > 0 ? spent / limit : 0;
  const remaining = Math.max(0, limit - spent);

  let statusText: string;
  let statusColor: string;
  if (progress > 1) {
    statusText = `$${((spent - limit) / 100).toFixed(2)} past your goal`;
    statusColor = "text-coral-300";
  } else if (progress > 0.8) {
    statusText = `$${(remaining / 100).toFixed(2)} left — getting close!`;
    statusColor = "text-peach-300";
  } else {
    statusText = `$${(remaining / 100).toFixed(2)} left this month`;
    statusColor = "text-sage-400";
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
      <ProgressRing progress={progress} size={56} strokeWidth={5} />
      <div className="flex-1">
        <p className="text-sm font-bold">
          {category.emoji} {category.label}
        </p>
        <p className="text-xs text-warm-gray">
          ${(spent / 100).toFixed(2)} of ${(limit / 100).toFixed(2)}
        </p>
        <p className={`mt-0.5 text-xs font-bold ${statusColor}`}>
          {statusText}
        </p>
      </div>
    </div>
  );
}
