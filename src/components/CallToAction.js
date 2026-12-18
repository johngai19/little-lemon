import { Link } from "react-router-dom";
import { HERO_IMAGE } from "../images";

// Hero section of the homepage: the restaurant's name, location and a
// short introduction, with a clear call to action to reserve a table.
function CallToAction() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <Link to="/booking" className="button">
            Reserve a Table
          </Link>
        </div>
        <img
          className="hero-image"
          src={HERO_IMAGE}
          alt="A selection of Mediterranean dishes served at Little Lemon"
        />
      </div>
    </section>
  );
}

export default CallToAction;
