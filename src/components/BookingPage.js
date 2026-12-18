import BookingForm from "./BookingForm";
import BookingSlot from "./BookingSlot";

// Booking page (route "/booking"): the reservation form plus the list
// of available times for the selected date. The booking state and the
// submit function are passed down from Main.
function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-page" aria-label="Reserve a table">
      <div className="container booking-page-inner">
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm}
        />
        <BookingSlot availableTimes={availableTimes} />
      </div>
    </section>
  );
}

export default BookingPage;
