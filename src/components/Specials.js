import {
  GREEK_SALAD_IMAGE,
  BRUSCHETTA_IMAGE,
  LEMON_DESSERT_IMAGE,
} from "../images";

// This week's specials, rendered from data so the menu is easy to
// update. Each card has a photo, name, price, description and an
// order link, matching the Figma design.
const specials = [
  {
    id: "greek-salad",
    name: "Greek salad",
    price: "$12.99",
    image: GREEK_SALAD_IMAGE,
    alt: "A fresh Greek salad with tomatoes, cucumber, olives and feta",
    description:
      "The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    id: "bruschetta",
    name: "Bruschetta",
    price: "$5.99",
    image: BRUSCHETTA_IMAGE,
    alt: "Bruschetta topped with tomato, garlic and basil",
    description:
      "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    id: "lemon-dessert",
    name: "Lemon Dessert",
    price: "$5.00",
    image: LEMON_DESSERT_IMAGE,
    alt: "A slice of lemon tart, the signature Little Lemon dessert",
    description:
      "This comes straight from grandma's recipe book. Every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

function Specials() {
  return (
    <section className="specials" id="menu" aria-label="This week's specials">
      <div className="container">
        <div className="specials-header">
          <h2>This Weeks Specials!</h2>
          <a href="/#menu" className="button">
            Online Menu
          </a>
        </div>
        <div className="specials-grid">
          {specials.map((special) => (
            <article className="special-card" key={special.id}>
              <img src={special.image} alt={special.alt} />
              <div className="special-body">
                <div className="special-title">
                  <h3>{special.name}</h3>
                  <span className="special-price">{special.price}</span>
                </div>
                <p>{special.description}</p>
                <a href="/#order-online" className="order-link">
                  Order a delivery
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specials;
