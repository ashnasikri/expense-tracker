import { describe, it, expect, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AmountInput from "@/components/ui/AmountInput";

describe("AmountInput", () => {
  it("renders with $0.00 placeholder", () => {
    render(<AmountInput value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText("0.00")).toBeInTheDocument();
    cleanup();
  });

  it("calls onChange with valid decimal input", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<AmountInput value="" onChange={onChange} />);

    const input = screen.getByPlaceholderText("0.00");
    await user.type(input, "12.50");

    expect(onChange).toHaveBeenCalled();
    const calls = onChange.mock.calls.map((c) => c[0]);
    expect(calls).toContain("1");
    cleanup();
  });

  it("rejects non-numeric characters", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<AmountInput value="" onChange={onChange} />);

    const input = screen.getByPlaceholderText("0.00");
    await user.type(input, "abc");

    // The handler strips non-numeric chars, so onChange gets empty string
    const calls = onChange.mock.calls.map((c) => c[0]);
    calls.forEach((val) => expect(val).not.toMatch(/[a-z]/));
    cleanup();
  });

  it("rejects multiple decimal points", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    // Simulate component with current value "1.2"
    render(<AmountInput value="1.2" onChange={onChange} />);

    const input = screen.getByPlaceholderText("0.00");
    // userEvent.type appends to existing value in the DOM, producing "1.2."
    await user.type(input, ".");

    // Handler should not pass through any value containing two decimal points
    const callsWithTwoDots = onChange.mock.calls.filter((c) => {
      const val = c[0] as string;
      return val.split(".").length > 2;
    });
    expect(callsWithTwoDots).toHaveLength(0);
    cleanup();
  });

  it("rejects more than 2 decimal places", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<AmountInput value="1.23" onChange={onChange} />);

    const input = screen.getByPlaceholderText("0.00");
    await user.type(input, "4");

    // Handler should not pass through any value with >2 decimal places
    const callsWithThreeDecimals = onChange.mock.calls.filter((c) => {
      const val = c[0] as string;
      const parts = val.split(".");
      return parts[1] && parts[1].length > 2;
    });
    expect(callsWithThreeDecimals).toHaveLength(0);
    cleanup();
  });
});
