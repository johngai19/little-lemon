import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { initializeTimes, updateTimes } from "./Main";

// Unit tests for the booking time state (Main) and for the app shell.
// Run them with: npm test
describe("initializeTimes and updateTimes", () => {
  test("initializeTimes returns a non-empty list of available times", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    times.forEach((time) => {
      expect(time).toMatch(/^\d{1,2}:\d{2}$/);
    });
  });

  test("updateTimes returns a non-empty list of times for the selected date", () => {
    const times = updateTimes([], {
      type: "UPDATE_TIMES",
      payload: "2026-12-25",
    });
    expect(times.length).toBeGreaterThan(0);
  });

  test("updateTimes returns the current state for an unknown action", () => {
    expect(updateTimes(["17:00"], { type: "UNKNOWN" })).toEqual(["17:00"]);
  });
});

describe("App", () => {
  test("renders the Little Lemon heading on the homepage", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(
      screen.getByRole("heading", { name: "Little Lemon", level: 1 })
    ).toBeInTheDocument();
  });

  test("renders a Reserve a Table link to the booking page", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(
      screen.getByRole("link", { name: /Reserve a Table/i })
    ).toHaveAttribute("href", "/booking");
  });

  test("renders the booking form on the /booking route", () => {
    render(
      <MemoryRouter initialEntries={["/booking"]}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("Book Now")).toBeInTheDocument();
    expect(screen.getByLabelText("Choose date")).toBeInTheDocument();
    expect(screen.getByLabelText("Choose time")).toBeInTheDocument();
  });
});
