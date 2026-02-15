"use client";

import { useState } from "react";
import QuickLogForm from "@/components/expense/QuickLogForm";
import NudgeCard from "@/components/ui/NudgeCard";
import { pickMessage } from "@/lib/encouragement";

export default function LogPage() {
  const [nudge, setNudge] = useState<string | null>(null);

  function handleSave() {
    setNudge(pickMessage("onLog"));
  }

  return (
    <div className="flex flex-col gap-6 px-5 pt-8">
      <div>
        <h1 className="text-2xl font-bold">Log an expense</h1>
        <p className="mt-1 text-sm text-warm-gray">
          Two taps and you&apos;re done — easy peasy
        </p>
      </div>

      {nudge && (
        <NudgeCard
          key={nudge}
          message={nudge}
          variant="positive"
        />
      )}

      <QuickLogForm onSave={handleSave} />
    </div>
  );
}
