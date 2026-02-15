"use client";

import { useState } from "react";
import { categories } from "@/lib/categories";
import { useBudgets } from "@/lib/hooks/useBudgets";
import { useExpenses } from "@/lib/hooks/useExpenses";
import BudgetWizardStep from "@/components/budget/BudgetWizardStep";
import BudgetProgressCard from "@/components/budget/BudgetProgressCard";
import Button from "@/components/ui/Button";
import NudgeCard from "@/components/ui/NudgeCard";

export default function BudgetPage() {
  const { budgets, setBudget, getBudget } = useBudgets();
  const { getMonthTotal } = useExpenses();
  const [wizardActive, setWizardActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  function handleSet(amount: number) {
    setBudget(categories[currentStep].id, amount);
    advance();
  }

  function advance() {
    if (currentStep < categories.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setWizardActive(false);
      setCurrentStep(0);
    }
  }

  // Show wizard
  if (wizardActive) {
    const cat = categories[currentStep];
    const existing = getBudget(cat.id);
    return (
      <div className="flex flex-col gap-6 px-5 pt-8">
        <div>
          <h1 className="text-2xl font-bold">Set your goals</h1>
          <p className="mt-1 text-sm text-warm-gray">
            One at a time — skip any you don&apos;t need
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <BudgetWizardStep
            key={cat.id}
            category={cat}
            currentLimit={existing?.monthlyLimit}
            onSet={handleSet}
            onSkip={advance}
            stepNumber={currentStep + 1}
            totalSteps={categories.length}
          />
        </div>
      </div>
    );
  }

  // Show budget overview
  const activeBudgets = budgets
    .map((b) => {
      const cat = categories.find((c) => c.id === b.categoryId);
      const spent = getMonthTotal(b.categoryId);
      return cat ? { budget: b, category: cat, spent } : null;
    })
    .filter(Boolean) as { budget: (typeof budgets)[0]; category: (typeof categories)[0]; spent: number }[];

  return (
    <div className="flex flex-col gap-6 px-5 pt-8">
      <div>
        <h1 className="text-2xl font-bold">Budget goals</h1>
        <p className="mt-1 text-sm text-warm-gray">
          Gentle goals to keep you on track
        </p>
      </div>

      {activeBudgets.length === 0 ? (
        <NudgeCard
          message="Ready when you are — no rush at all ✨ Setting even one small goal is a great start."
          variant="info"
        />
      ) : (
        <div className="flex flex-col gap-2">
          {activeBudgets.map(({ budget, category, spent }) => (
            <BudgetProgressCard
              key={budget.categoryId}
              category={category}
              spent={spent}
              limit={budget.monthlyLimit}
            />
          ))}
        </div>
      )}

      <Button onClick={() => setWizardActive(true)} className="w-full">
        {budgets.length > 0 ? "Update goals" : "Set your first goal"} 🎯
      </Button>
    </div>
  );
}
