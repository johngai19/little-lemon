// Lists the bookable times for the chosen date, so guests can see
// at a glance which slots are still free before they submit.
function BookingSlot({ availableTimes }) {
  return (
    <section className="booking-slots" aria-label="Available booking times">
      <h3>Available Times</h3>
      {availableTimes.length === 0 ? (
        <p>No times are available for this date. Please choose another date.</p>
      ) : (
        <ul>
          {availableTimes.map((availableTime) => (
            <li key={availableTime}>{availableTime}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default BookingSlot;
