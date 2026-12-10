
import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero-section" id="home">

      <img
        className="hero-image"
        src="/images/216-barber-hero.jpg"
        alt="216 Barber Lac 2"
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-subtitle">
          216 BARBER — LAC 2
        </span>

        <h1>
          L'élégance commence
          <br />
          par votre style.
        </h1>

        <p className="hero-description">
          Découvrez l'univers du 216 BARBER,
          où précision, style et savoir-faire
          donnent naissance à une expérience unique.
        </p>

        <div className="buttons">

          <a href="#contact" className="button">
            Nous contacter
          </a>

          <a href="#services" className="button button-outline">
            Nos services
          </a>

        </div>

      </div>

    </section>
  )
}

export default HeroSection
