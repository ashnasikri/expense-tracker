"use client";

import { useState } from "react";
import { Category } from "@/lib/types";
import AmountInput from "@/components/ui/AmountInput";
import Button from "@/components/ui/Button";

interface BudgetWizardStepProps {
  category: Category;
  currentLimit?: number; // in cents
  onSet: (amount: number) => void;
  onSkip: () => void;
  stepNumber: number;
  totalSteps: number;
}

export default function BudgetWizardStep({
  category,
  currentLimit,
  onSet,
  onSkip,
  stepNumber,
  totalSteps,
}: BudgetWizardStepProps) {
  const [amount, setAmount] = useState(
    currentLimit ? (currentLimit / 100).toFixed(2) : ""
  );

  function handleSet() {
    const cents = Math.round(parseFloat(amount) * 100);
    if (isNaN(cents) || cents <= 0) return;
    onSet(cents);
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="text-xs font-bold text-warm-gray">
        {stepNumber} of {totalSteps}
      </p>

      <div
        className={`flex h-20 w-20 items-center justify-center rounded-full text-4xl ${category.color}`}
      >
        {category.emoji}
      </div>

      <div>
        <h2 className="text-xl font-bold">{category.label}</h2>
        <p className="mt-1 text-sm text-warm-gray">
          How much would you like to spend on {category.label.toLowerCase()} this
          month?
        </p>
      </div>

      <AmountInput value={amount} onChange={setAmount} autoFocus />

      <div className="flex w-full gap-3">
        <Button variant="secondary" onClick={onSkip} className="flex-1">
          Skip
        </Button>
        <Button
          onClick={handleSet}
          disabled={!amount || parseFloat(amount) <= 0}
          className="flex-1"
        >
          Set goal
        </Button>
      </div>
    </div>
  );
}
