import "./Gallery.css";

const images = [
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
  "/images/image4.jpg",
  "/images/image5.jpg",
  "/images/image6.jpg",
];

function Gallery() {
  return (
    <section className="gallery" id="gallery">

      {/* HEADER */}

      <div className="gallery-header">

        <span className="gallery-label">
          NOTRE UNIVERS
        </span>

        <h2>
          Notre <span>Galerie</span>
        </h2>

        <p>
          Découvrez notre savoir-faire à travers
          nos coupes et nos styles.
        </p>

        <div className="gallery-divider"></div>

      </div>

      {/* GALLERY GRID */}

      <div className="gallery-grid">

        {images.map((image, index) => (
          <div
            className="gallery-item"
            key={`${image}-${index}`}
          >

            <img
              src={image}
              alt={`Style de coiffure 216 BARBER ${index + 1}`}
              loading="lazy"
            />

          </div>
        ))}

      </div>

    </section>
  );
}

export default Gallery;
