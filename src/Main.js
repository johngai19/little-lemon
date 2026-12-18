import { useReducer } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Homepage from "./components/Homepage";
import BookingPage from "./components/BookingPage";
import ConfirmedBooking from "./components/ConfirmedBooking";
import { fetchAPI, submitAPI } from "./api";

// Returns the bookable times for today. Used as the lazy initializer
// for useReducer, so the booking form starts with live API data.
export function initializeTimes() {
  return fetchAPI(new Date());
}

// Reducer for the available booking times. When the user picks another
// date, the booking form dispatches UPDATE_TIMES and the times are
// re-fetched from the API for that date.
export function updateTimes(state, action) {
  switch (action.type) {
    case "UPDATE_TIMES":
      return fetchAPI(new Date(action.payload));
    default:
      return state;
  }
}

// Main content and routing. The booking state lives here so it can be
// shared between the booking page and its form (state is lifted up).
function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );
  const navigate = useNavigate();

  // Submits a booking to the API. On success the user is taken to the
  // confirmation page; the API returns false only if a submission fails.
  function submitForm(formData) {
    if (submitAPI(formData)) {
      navigate("/confirmed");
    }
  }

  return (
    <main>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </main>
  );
}

export default Main;
