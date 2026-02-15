import { Category } from "./types";

export const categories: Category[] = [
  { id: "food", emoji: "🍜", label: "Food", color: "bg-peach-100" },
  { id: "transport", emoji: "🚌", label: "Transport", color: "bg-lavender-100" },
  { id: "shopping", emoji: "🛍️", label: "Shopping", color: "bg-pink-100" },
  { id: "fun", emoji: "✨", label: "Fun", color: "bg-lavender-50" },
  { id: "health", emoji: "💆", label: "Health", color: "bg-sage-100" },
  { id: "bills", emoji: "📄", label: "Bills", color: "bg-cream-dark" },
  { id: "coffee", emoji: "☕", label: "Coffee", color: "bg-peach-50" },
  { id: "other", emoji: "🌸", label: "Other", color: "bg-pink-50" },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
