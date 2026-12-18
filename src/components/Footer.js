import { Link } from "react-router-dom";

// Site footer with navigation, contact details and social links.
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <section aria-label="About Little Lemon">
          <h3>Little Lemon</h3>
          <p>
            A family-owned Mediterranean restaurant in Chicago, serving
            traditional recipes with a modern twist since 1998.
          </p>
        </section>
        <nav aria-label="Footer">
          <h3>Doormat Navigation</h3>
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
          </ul>
        </nav>
        <section aria-label="Contact">
          <h3>Contact</h3>
          <address>
            123 Lemon Street
            <br />
            Chicago, IL 60601
            <br />
            <a href="tel:+13125550134">(312) 555-0134</a>
            <br />
            <a href="mailto:hello@littlelemon.example">
              hello@littlelemon.example
            </a>
          </address>
        </section>
        <section aria-label="Social media links">
          <h3>Social Media Links</h3>
          <ul>
            <li>
              <a href="https://www.facebook.com">Facebook</a>
            </li>
            <li>
              <a href="https://www.instagram.com">Instagram</a>
            </li>
            <li>
              <a href="https://www.x.com">X</a>
            </li>
          </ul>
        </section>
      </div>
      <p className="copyright">
        &copy; {new Date().getFullYear()} Little Lemon. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
