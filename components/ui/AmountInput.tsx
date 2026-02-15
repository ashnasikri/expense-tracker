"use client";

import { useRef, useEffect } from "react";

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
  autoFocus?: boolean;
}

export default function AmountInput({
  value,
  onChange,
  autoFocus,
}: AmountInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  function handleChange(raw: string) {
    // Allow only digits and one decimal point, max 2 decimal places
    const cleaned = raw.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    if (parts.length > 2) return;
    if (parts[1] && parts[1].length > 2) return;
    onChange(cleaned);
  }

  return (
    <div className="flex items-center justify-center gap-1">
      <span className="text-3xl font-bold text-lavender-300">$</span>
      <input
        ref={inputRef}
        type="text"
        inputMode="decimal"
        placeholder="0.00"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className="w-40 bg-transparent text-center text-4xl font-bold text-foreground outline-none placeholder:text-warm-gray/40"
      />
    </div>
  );
}
