import { Link } from "react-router-dom";
import { useState } from "react";
import "./Header.css";
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
  <Link to="/" className="logo">DIVINE AURA</Link>

  <nav className={menuOpen ? "nav open" : "nav"}>
    <Link to="/" onClick={() => setMenuOpen(false)}className="font">Home</Link>
    <Link to="/BlogDetails" onClick={() => setMenuOpen(false)}className="font">Blog</Link>
    <Link to="/collections" onClick={() => setMenuOpen(false)}className="font">Collections</Link>
    <Link to="/Contact" onClick={() => setMenuOpen(false)} className="font">Contact Us</Link>
  </nav>

  <div className="header-right">
    <div className="s icons desktop-only">
      <span>🔍</span>
      <span>♡</span>
      <span>🛒</span>
      <Link to="/CreateAccount">👤</Link>
    </div>
  </div>

  {/* mobile toggle */}
  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>
</header>

  );
}
