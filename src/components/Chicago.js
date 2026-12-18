import { RESTAURANT_IMAGE } from "../images";

// About section: the story of Little Lemon and its owners, Mario and
// Adrian, with a photo of the dining room.
function Chicago() {
  return (
    <section className="about" id="about" aria-label="About Little Lemon">
      <div className="container about-inner">
        <div className="about-text">
          <h2>Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            Little Lemon is owned by two Italian brothers, Mario and Adrian,
            who moved to the United States to pursue their shared dream of
            owning a restaurant.
          </p>
          <p>
            To craft the menu, Mario relies on family recipes and his
            experience as a chef in Italy. Adrian does all the marketing for
            the restaurant and led the effort to expand the menu beyond
            classic Italian to incorporate additional cuisines from the
            Mediterranean region.
          </p>
        </div>
        <img
          className="about-image"
          src={RESTAURANT_IMAGE}
          alt="The dining room of the Little Lemon restaurant"
        />
      </div>
    </section>
  );
}

export default Chicago;
