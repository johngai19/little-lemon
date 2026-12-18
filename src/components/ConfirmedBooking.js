import { Link } from "react-router-dom";

// Confirmation page shown after a booking is submitted successfully
// (route "/confirmed"). It reassures the guest and offers a way back
// to the homepage.
function ConfirmedBooking() {
  return (
    <section className="confirmed" aria-label="Booking confirmed">
      <div className="container confirmed-inner">
        <p className="confirmed-icon" aria-hidden="true">
          &#10003;
        </p>
        <h2>Booking Confirmed!</h2>
        <p>
          Thank you for reserving a table at Little Lemon. Your booking has
          been received and we look forward to welcoming you.
        </p>
        <p>
          If your plans change, please call us at (312) 555-0134 and we will
          happily adjust or cancel your reservation.
        </p>
        <Link to="/" className="button">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
