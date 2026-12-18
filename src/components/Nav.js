import { Link } from "react-router-dom";

// Site navigation. Semantic <nav> with an accessible label, and
// React Router links so navigation does not reload the page.
function Nav() {
  return (
    <nav aria-label="Primary">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <a href="/#about">About</a>
        </li>
        <li>
          <a href="/#menu">Menu</a>
        </li>
        <li>
          <Link to="/booking">Reservations</Link>
        </li>
        <li>
          <a href="/#order-online">Order Online</a>
        </li>
        <li>
          <a href="#login">Login</a>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
