import './About.css'
import Button from "../button/Button"

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-content">

        <span className="about-label">
          NOTRE HISTOIRE
        </span>

        <h2>
          L'art de la coiffure,
          <br />
          notre passion.
        </h2>

        <div className="about-divider"></div>

        <p>
          Chez 216 BARBER, nous croyons que chaque
          coupe reflète une personnalité.
          <br /><br />
          Notre passion pour la coiffure masculine,
          notre précision et notre savoir-faire nous
          permettent de vous offrir une expérience
          unique, alliant élégance et modernité.
        </p>

        <Button
          text="Découvrir nos services"
          href="#services"
        />

      </div>

      <div className="about-image">
        <img
          src="/images/216aboutbarber.webp"
          alt="Salon 216 BARBER"
          loading="lazy"
        />
      </div>

    </section>
  )
}

export default About
