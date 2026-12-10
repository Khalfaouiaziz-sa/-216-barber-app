import './Services.css'

function Services() {
  const services = [
    {
      number: "01",
      image: "/images/pexels-clark07-27467943.jpg",
      name: "Coupe classique",
      description:
        "Une coupe intemporelle, adaptée à votre style et à votre personnalité.",
      price: "20 DT",
    },
    {
      number: "02",
      image: "/images/pexels-mk7-bober-41368449-11169551.jpg",
      name: "Taille de barbe",
      description:
        "Une taille précise pour une barbe soignée et un look élégant.",
      price: "10 DT",
    },
    {
      number: "03",
      image: "/images/pexels-rebornfilmes-33461079.jpg",
      name: "Dégradé à blanc",
      description:
        "Un dégradé moderne, réalisé avec précision et souci du détail.",
      price: "20 DT",
    },
    {
      number: "04",
      image: "/images/pexels-vlady-b-462525121-16997937.jpg",
      name: "Coupe & barbe",
      description:
        "Une expérience complète pour une apparence soignée et raffinée.",
      price: "25 DT",
    },
  ]

  return (
    <section className="services-section" id="services">

      {/* HEADER */}

      <div className="services-header">

        <span className="services-label">
          NOS PRESTATIONS
        </span>

        <h2>
          Nos <span>Services</span>
        </h2>

        <p>
          L'excellence de la coiffure masculine,
          au service de votre style.
        </p>

        <div className="services-divider"></div>

      </div>

      {/* SERVICES GRID */}

      <div className="services-grid">

        {services.map((service) => (
          <article
            className="service-card"
            key={service.number}
          >

            <div className="service-card-top">
              <span className="service-number">
                {service.number}
              </span>
            </div>

            {/* 
            <div className="service-image"> 
              <img
                src={service.image}
                alt={service.name}
                loading="lazy"
              />
            </div>
            */}

            

            <div className="service-info">

              <h3>{service.name}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <div className="service-card-bottom">
                <span className="service-price">
                  {service.price}
                </span>
              </div>

            </div>

          </article>
        ))}

      </div>

    </section>
  )
}

export default Services