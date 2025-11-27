import { describe, test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import BookEntry from "../BookEntry";

describe("BookEntry Component", () => {
  const mockProps = {
    title: "Test Book Title",
    description: "This is a test book description.",
    imageUrl: "https://example.com/test-image.jpg",
  };

  test("check book title is correct", () => {
    render(<BookEntry {...mockProps} />);
    const titleElement = screen.getByText("Test Book Title");
    expect(titleElement).toBeInTheDocument();
    expect(titleElement.tagName).toBe("H1");
  });

  test("check book description is hidden", () => {
    render(<BookEntry {...mockProps} />);
    const description = screen.queryByText("This is a test book description.");
    expect(description).not.toBeInTheDocument();
  });

  test("check book description toggle button", () => {
    render(<BookEntry {...mockProps} />);

    const toggleButton = screen.getByRole("button", {
      name: /view description/i,
    });
    fireEvent.click(toggleButton);

    const description = screen.getByText("This is a test book description.");
    expect(description).toBeInTheDocument();

    expect(toggleButton).toHaveTextContent("Hide Description");
  });
});
