import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

// Unit tests for the table booking form. Run them with: npm test
const availableTimes = ["17:00", "17:30", "18:00"];

function setup(times = availableTimes) {
  const dispatch = jest.fn();
  const submitForm = jest.fn();
  render(
    <BookingForm
      availableTimes={times}
      dispatch={dispatch}
      submitForm={submitForm}
    />
  );
  return { dispatch, submitForm };
}

test("renders the static heading 'Book Now'", () => {
  setup();
  expect(screen.getByText("Book Now")).toBeInTheDocument();
});

test("renders the date, time, guests and occasion fields", () => {
  setup();
  expect(screen.getByLabelText("Choose date")).toBeInTheDocument();
  expect(screen.getByLabelText("Choose time")).toBeInTheDocument();
  expect(screen.getByLabelText("Number of guests")).toBeInTheDocument();
  expect(screen.getByLabelText("Occasion")).toBeInTheDocument();
});

test("the time field offers the available booking times", () => {
  setup();
  availableTimes.forEach((time) => {
    expect(screen.getByRole("option", { name: time })).toBeInTheDocument();
  });
});

test("dispatches UPDATE_TIMES with the selected date when the date changes", () => {
  const { dispatch } = setup();
  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: "2026-12-25" },
  });
  expect(dispatch).toHaveBeenCalledWith({
    type: "UPDATE_TIMES",
    payload: "2026-12-25",
  });
});

test("shows a date error and disables the submit button when the date is empty", () => {
  setup();
  const dateInput = screen.getByLabelText("Choose date");
  fireEvent.change(dateInput, { target: { value: "" } });
  fireEvent.blur(dateInput);
  expect(screen.getByRole("alert")).toHaveTextContent("Please choose a date.");
  expect(
    screen.getByRole("button", { name: /Make your reservation/i })
  ).toBeDisabled();
});

test("rejects a guest count outside 1 to 10", () => {
  setup();
  const guestsInput = screen.getByLabelText("Number of guests");
  fireEvent.change(guestsInput, { target: { value: "0" } });
  fireEvent.blur(guestsInput);
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Please enter a number of guests between 1 and 10."
  );
});

test("submits the booking details when the form is valid", () => {
  const { submitForm } = setup();
  fireEvent.click(
    screen.getByRole("button", { name: /Make your reservation/i })
  );
  expect(submitForm).toHaveBeenCalledWith(
    expect.objectContaining({
      time: "17:00",
      guests: 1,
      occasion: "Birthday",
    })
  );
});
