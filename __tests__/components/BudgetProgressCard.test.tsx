import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import BudgetProgressCard from "@/components/budget/BudgetProgressCard";

const mockCategory = {
  id: "food",
  emoji: "🍜",
  label: "Food",
  color: "bg-peach-100",
};

describe("BudgetProgressCard", () => {
  it('under budget: shows "left this month" in sage color', () => {
    render(
      <BudgetProgressCard category={mockCategory} spent={3000} limit={10000} />
    );
    expect(screen.getByText("$70.00 left this month")).toBeInTheDocument();
    const el = screen.getByText("$70.00 left this month");
    expect(el.className).toContain("text-sage-400");
  });

  it('near budget (>80%): shows "getting close!" in peach', () => {
    render(
      <BudgetProgressCard category={mockCategory} spent={8500} limit={10000} />
    );
    expect(
      screen.getByText("$15.00 left — getting close!")
    ).toBeInTheDocument();
    const el = screen.getByText("$15.00 left — getting close!");
    expect(el.className).toContain("text-peach-300");
  });

  it('over budget: shows "past your goal" in coral', () => {
    render(
      <BudgetProgressCard category={mockCategory} spent={12000} limit={10000} />
    );
    expect(screen.getByText("$20.00 past your goal")).toBeInTheDocument();
    const el = screen.getByText("$20.00 past your goal");
    expect(el.className).toContain("text-coral-300");
  });
});
