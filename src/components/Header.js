import { Link } from "react-router-dom";
import Nav from "./Nav";

// Site header with the Little Lemon logo (inline SVG, so the brand mark
// works without an image asset) and the primary navigation.
function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Little Lemon - home">
          <svg
            className="logo-mark"
            viewBox="0 0 64 64"
            role="img"
            aria-label="Lemon"
          >
            <ellipse cx="32" cy="36" rx="24" ry="18" fill="#F4CE14" />
            <ellipse cx="32" cy="36" rx="24" ry="18" fill="none" stroke="#495E57" strokeWidth="2" />
            <path d="M52 22 Q60 12 58 8 Q50 10 48 20 Z" fill="#495E57" />
            <path d="M14 26 Q8 28 6 34" fill="none" stroke="#495E57" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="logo-text">
            <span className="logo-name">Little Lemon</span>
            <span className="logo-city">Chicago</span>
          </span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}

export default Header;
