
import "./Contact.css";
import {
  FaPhone,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

function Contact() {
  const contacts = [
    {
      icon: <FaPhone />,
      name: "Téléphone",
      description: "Appelez-nous directement",
      link: "tel:+21653353839",
    },
    {
      icon: <FaWhatsapp />,
      name: "WhatsApp",
      description: "Discutez avec nous",
      link: "https://wa.me/21653353839",
    },
    {
      icon: <FaInstagram />,
      name: "Instagram",
      description: "Découvrez nos réalisations",
      link: "https://www.instagram.com/216barber_/",
    },
    {
      icon: <FaFacebook />,
      name: "Facebook",
      description: "Suivez notre page",
      link: "https://facebook.com/USERNAME",
    },
  ];

  return (
    <section className="contact-section" id="contact">

      <div className="contact-header">
        <span className="contact-label">
          RESTEZ EN CONTACT
        </span>

        <h2>
          Contactez <span>-nous</span>
        </h2>

        <p>
          Nous serions ravis d'avoir de vos nouvelles.
          Choisissez votre moyen de contact préféré.
        </p>

        <div className="contact-divider"></div>
      </div>

      <div className="contact-grid">
        {contacts.map((contact, id) => (
          <a
            href={contact.link}
            key={id}
            className="contact-card"
            target={
              id === 0 ? undefined : "_blank"
            }
            rel="noreferrer"
          >
            <div className="contact-icon">
              {contact.icon}
            </div>

            <h3>{contact.name}</h3>

            <p>{contact.description}</p>

            <span className="contact-arrow">
              →
            </span>
          </a>
        ))}
      </div>

    </section>
  );
}

export default Contact;
