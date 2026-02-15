import { describe, it, expect } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NudgeCard from "@/components/ui/NudgeCard";

describe("NudgeCard", () => {
  it("renders the message text", () => {
    render(<NudgeCard message="You're doing great!" />);
    expect(screen.getByText("You're doing great!")).toBeInTheDocument();
    cleanup();
  });

  it("dismiss button hides the card", async () => {
    const user = userEvent.setup();
    render(<NudgeCard message="Test nudge" />);

    expect(screen.getByText("Test nudge")).toBeInTheDocument();

    const dismissBtn = screen.getByLabelText("Dismiss");
    await user.click(dismissBtn);

    expect(screen.queryByText("Test nudge")).not.toBeInTheDocument();
    cleanup();
  });
});
