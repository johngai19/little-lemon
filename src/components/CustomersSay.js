// Customer testimonials, rendered from data. The star rating is
// announced to screen readers with aria-label, and the initials
// avatar keeps the section free of extra image assets.
const testimonials = [
  {
    id: "maria",
    name: "Maria S.",
    initials: "MS",
    rating: 5,
    quote:
      "The Greek salad is the best I have had outside of Athens. Booking a table online took less than a minute.",
  },
  {
    id: "james",
    name: "James L.",
    initials: "JL",
    rating: 5,
    quote:
      "A lovely family restaurant. The lemon dessert alone is worth the visit, and the staff remember your name.",
  },
  {
    id: "ana",
    name: "Ana R.",
    initials: "AR",
    rating: 5,
    quote:
      "We celebrated our anniversary here. The booking form showed the available times right away - so easy.",
  },
  {
    id: "david",
    name: "David K.",
    initials: "DK",
    rating: 5,
    quote:
      "The bruschetta and the atmosphere are wonderful. My go-to place in Chicago for Mediterranean food.",
  },
];

function CustomersSay() {
  return (
    <section className="testimonials" aria-label="What our customers say">
      <div className="container">
        <h2>What our customers say!</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.id}>
              <p
                className="stars"
                aria-label={`Rated ${testimonial.rating} out of 5 stars`}
              >
                {"\u2605".repeat(testimonial.rating)}
              </p>
              <div className="testimonial-person">
                <span className="avatar" aria-hidden="true">
                  {testimonial.initials}
                </span>
                <span>{testimonial.name}</span>
              </div>
              <p>&ldquo;{testimonial.quote}&rdquo;</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomersSay;
