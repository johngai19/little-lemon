import { useEffect, useState } from "react";

// Today's date as yyyy-mm-dd in local time (for the date input and
// for checking that a booking is not in the past).
function todayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Controlled booking form. The date, time, number of guests and
// occasion are held in state; the available times come from the
// parent (Main) and are updated through the API when the date changes.
function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState(todayString());
  const [time, setTime] = useState(availableTimes[0] || "");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // When the available times change (for example after picking another
  // date), select the first available time if the current one is no
  // longer bookable.
  useEffect(() => {
    if (availableTimes.length > 0 && !availableTimes.includes(time)) {
      setTime(availableTimes[0]);
    }
  }, [availableTimes, time]);

  // Validation rules: a date is required and cannot be in the past,
  // a time must be selected, and the party size is 1 to 10 guests.
  const dateError =
    !date ? "Please choose a date." : date < todayString() ? "The date cannot be in the past. Please choose today or a future date." : "";
  const timeError = !time ? "Please choose a time." : "";
  const guestsError =
    guests === "" || guests === null
      ? "Please enter the number of guests."
      : Number(guests) < 1
        ? "A table needs at least 1 guest."
        : Number(guests) > 10
          ? "For parties larger than 10, please call the restaurant at (312) 555-0134."
          : "";
  const isFormValid = !dateError && !timeError && !guestsError;

  // Show an error only after the user has visited the field or tried
  // to submit, so the form does not start out covered in messages.
  const showError = (field) => (touched[field] || submitted) && true;

  function handleDateChange(event) {
    const newDate = event.target.value;
    setDate(newDate);
    dispatch({ type: "UPDATE_TIMES", payload: newDate });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (!isFormValid) {
      return;
    }
    submitForm({
      date,
      time,
      guests: Number(guests),
      occasion,
    });
  }

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Reserve a table"
      noValidate={false}
    >
      <h2>Book Now</h2>
      <div className="form-field">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          value={date}
          min={todayString()}
          required
          aria-required="true"
          aria-invalid={showError("date") && Boolean(dateError)}
          aria-describedby="res-date-error"
          onChange={handleDateChange}
          onBlur={() => setTouched({ ...touched, date: true })}
        />
        {showError("date") && dateError && (
          <p className="field-error" id="res-date-error" role="alert">
            {dateError}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={time}
          required
          aria-required="true"
          aria-invalid={showError("time") && Boolean(timeError)}
          aria-describedby="res-time-error"
          onChange={(event) => setTime(event.target.value)}
          onBlur={() => setTouched({ ...touched, time: true })}
        >
          {availableTimes.length === 0 && (
            <option value="">No times available</option>
          )}
          {availableTimes.map((availableTime) => (
            <option key={availableTime} value={availableTime}>
              {availableTime}
            </option>
          ))}
        </select>
        {showError("time") && timeError && (
          <p className="field-error" id="res-time-error" role="alert">
            {timeError}
          </p>
        )}
        {availableTimes.length === 0 && (
          <p className="field-error" role="alert">
            No tables are available for this date. Please choose another date.
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          placeholder="1"
          min="1"
          max="10"
          value={guests}
          required
          aria-required="true"
          aria-invalid={showError("guests") && Boolean(guestsError)}
          aria-describedby="guests-error"
          onChange={(event) => setGuests(event.target.value)}
          onBlur={() => setTouched({ ...touched, guests: true })}
        />
        {showError("guests") && guestsError && (
          <p className="field-error" id="guests-error" role="alert">
            {guestsError}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(event) => setOccasion(event.target.value)}
        >
          <option>Birthday</option>
          <option>Engagement</option>
          <option>Anniversary</option>
        </select>
      </div>
      <input
        className="button"
        type="submit"
        value="Make Your Reservation"
        disabled={!isFormValid}
        aria-label="Make your reservation"
      />
    </form>
  );
}

export default BookingForm;
