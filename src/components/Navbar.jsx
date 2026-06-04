import { useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

import logo from "../assets/images/logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo-container">
        <img
          src={logo}
          alt="Pravalika Jewels Logo"
          className="logo-img"
        />

        <h2 className="logo">
          Pravalika Jewels
        </h2>
      </div>

      {/* Hamburger */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Navigation Links */}
      <ul
        className={
          menuOpen
            ? "nav-links active"
            : "nav-links"
        }
      >
        <li>
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/collections"
            onClick={() => setMenuOpen(false)}
          >
            Collections
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
        </li>

        <li>
          <Link
            to="/reviews"
            onClick={() => setMenuOpen(false)}
          >
            Reviews
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </li>

        {/* WhatsApp Icon */}
        <li>
          <a
            href="https://wa.me/919652791403"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-header"
          >
            <FaWhatsapp />
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;