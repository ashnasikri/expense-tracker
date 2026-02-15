"use client";

import { useState } from "react";

interface NudgeCardProps {
  message: string;
  variant?: "info" | "positive" | "gentle-warning";
}

export default function NudgeCard({
  message,
  variant = "info",
}: NudgeCardProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const variantStyles = {
    info: "bg-lavender-50 border-lavender-200",
    positive: "bg-sage-50 border-sage-200",
    "gentle-warning": "bg-peach-50 border-coral-100",
  };

  return (
    <div
      className={`relative rounded-2xl border p-4 ${variantStyles[variant]} animate-fade-in`}
    >
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-2 right-2 text-warm-gray hover:text-foreground text-xs p-1"
        aria-label="Dismiss"
      >
        ✕
      </button>
      <p className="pr-6 text-sm leading-relaxed">{message}</p>
    </div>
  );
}
