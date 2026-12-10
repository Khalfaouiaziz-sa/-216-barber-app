
import "./Footer.css";

import {
  FaPhone,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Accueil", href: "#home" },
    { name: "À propos", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Galerie", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const contactLinks = [
    {
      icon: <FaPhone />,
      name: "+216 53 353 839",
      href: "tel:+21653353839",
    },
    {
      icon: <FaWhatsapp />,
      name: "WhatsApp",
      href: "https://wa.me/21653353839",
    },
    {
      icon: <FaInstagram />,
      name: "Instagram",
      href: "https://www.instagram.com/216barber_/",
    },
    {
      icon: <FaFacebook />,
      name: "Facebook",
      href: "https://www.facebook.com/",
    },
  ];

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="footer-logo-main">
              216
            </span>

            <span className="footer-logo-sub">
              BARBER
            </span>
          </a>

          <p>
            Votre style, notre identité.
            Découvrez l'élégance et le savoir-faire
            à chaque visite.
          </p>
        </div>

        {/* LOCATION */}

        <div className="footer-location">
          <h3>Localisation</h3>

          <a
            href="https://maps.app.goo.gl/CV96skSiKTQ9Ug7g6"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaMapMarkerAlt />
            <span>Notre adresse</span>
          </a>

          <p>
            Rendez-nous visite et profitez
            d'une expérience de coiffure
            professionnelle.
          </p>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-links">
          <h3>Liens rapides</h3>

          {quickLinks.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        {/* CONTACT */}

        <div className="footer-contact">
          <h3>Contact</h3>

          {contactLinks.map((contact) => (
            <a
              key={contact.name}
              href={contact.href}
              target={
                ["WhatsApp", "Instagram", "Facebook"].includes(contact.name)
                  ? "_blank"
                  : undefined
              }
              rel="noopener noreferrer"
            >
              {contact.icon}
              <span>{contact.name}</span>
            </a>
          ))}
        </div>

      </div>

      {/* FOOTER BOTTOM */}

      <div className="footer-bottom">
        <p>
          © {currentYear} 216 BARBER.
          Tous droits réservés.
        </p>

        <span>
          Conçu avec élégance.
        </span>
      </div>

    </footer>
  );
}

export default Footer;
