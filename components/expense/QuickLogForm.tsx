"use client";

import { useState } from "react";
import { categories } from "@/lib/categories";
import { useExpenses } from "@/lib/hooks/useExpenses";
import CategoryPill from "@/components/ui/CategoryPill";
import AmountInput from "@/components/ui/AmountInput";
import Button from "@/components/ui/Button";

interface QuickLogFormProps {
  onSave?: () => void;
}

export default function QuickLogForm({ onSave }: QuickLogFormProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const { addExpense } = useExpenses();

  function handleSave() {
    if (!selectedCategory || !amount) return;
    const cents = Math.round(parseFloat(amount) * 100);
    if (isNaN(cents) || cents <= 0) return;
    addExpense(selectedCategory, cents);
    setSelectedCategory(null);
    setAmount("");
    onSave?.();
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="mb-3 text-sm font-bold text-warm-gray">What was it for?</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <CategoryPill
              key={cat.id}
              category={cat}
              selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-bold text-warm-gray">How much?</p>
        <AmountInput
          value={amount}
          onChange={setAmount}
          autoFocus={false}
        />
      </div>

      <Button
        onClick={handleSave}
        disabled={!selectedCategory || !amount || parseFloat(amount) <= 0}
        className="w-full"
      >
        Log it ✨
      </Button>
    </div>
  );
}
