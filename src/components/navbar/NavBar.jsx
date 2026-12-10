
import { useState } from "react";
import "./NavBar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        <img
         src="/images/Logo216barber.png"
         alt="216 Barber Lac 2"
         className="logo-image"
      />
      </a>

      <button
        className="nav-icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen ? "Fermer le menu" : "Ouvrir le menu"
        }
        aria-expanded={isOpen}
        aria-controls="nav-menu"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      <ul
        id="nav-menu"
        className={`navlinks ${isOpen ? "active" : ""}`}
      >
        <li>
          <a href="#home" onClick={closeMenu}>
            Accueil
          </a>
        </li>

        <li>
          <a href="#about" onClick={closeMenu}>
            À propos
          </a>
        </li>

        <li>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
        </li>

        <li>
          <a href="#gallery" onClick={closeMenu}>
            Galerie
          </a>
        </li>

        <li>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;
