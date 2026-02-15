import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Mock the storage to avoid useSyncExternalStore issues
let mockExpenses: import("@/lib/types").Expense[] = [];
vi.mock("@/lib/storage", () => ({
  expenseStore: {
    useStore: () => mockExpenses,
    getSnapshot: () => mockExpenses,
    set: (value: import("@/lib/types").Expense[]) => {
      mockExpenses = value;
    },
  },
}));

import QuickLogForm from "@/components/expense/QuickLogForm";

describe("QuickLogForm", () => {
  beforeEach(() => {
    mockExpenses = [];
  });

  it("renders all 8 category pills", () => {
    render(<QuickLogForm />);
    const buttons = screen.getAllByRole("button");
    // 8 category pills + 1 save button = 9 buttons
    const categoryLabels = ["Food", "Transport", "Shopping", "Fun", "Health", "Bills", "Coffee", "Other"];
    for (const label of categoryLabels) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    cleanup();
  });

  it("save button is disabled initially", () => {
    render(<QuickLogForm />);
    const button = screen.getByRole("button", { name: /log it/i });
    expect(button).toBeDisabled();
    cleanup();
  });

  it("selecting category + entering amount enables save", async () => {
    const user = userEvent.setup();
    render(<QuickLogForm />);

    await user.click(screen.getByText("Food"));
    const input = screen.getByPlaceholderText("0.00");
    await user.type(input, "5.50");

    const button = screen.getByRole("button", { name: /log it/i });
    expect(button).not.toBeDisabled();
    cleanup();
  });

  it("calls onSave callback when form submitted", async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    render(<QuickLogForm onSave={onSave} />);

    await user.click(screen.getByText("Coffee"));
    const input = screen.getByPlaceholderText("0.00");
    await user.type(input, "4.25");

    const button = screen.getByRole("button", { name: /log it/i });
    await user.click(button);

    expect(onSave).toHaveBeenCalledOnce();
    cleanup();
  });
});
