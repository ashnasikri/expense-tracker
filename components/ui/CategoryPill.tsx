"use client";

import { Category } from "@/lib/types";

interface CategoryPillProps {
  category: Category;
  selected?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
}

export default function CategoryPill({
  category,
  selected,
  onClick,
  size = "md",
}: CategoryPillProps) {
  const sizeClasses =
    size === "sm"
      ? "px-3 py-1.5 text-xs gap-1"
      : "px-4 py-2.5 text-sm gap-1.5";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center rounded-full font-bold transition-all active:scale-95 ${sizeClasses} ${
        category.color
      } ${
        selected
          ? "ring-2 ring-lavender-300 ring-offset-2 ring-offset-cream"
          : "hover:ring-1 hover:ring-lavender-200"
      }`}
    >
      <span>{category.emoji}</span>
      <span>{category.label}</span>
    </button>
  );
}
